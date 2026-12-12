import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser, isStaff } from "@/lib/auth";
import { parseCourseSlugs, resolvePurchase } from "@/lib/orders";
import { purchaseAllowed } from "@/lib/availability";
import { createRazorpayOrder, paymentsEnabled } from "@/lib/razorpay";
import { gstFromInclusive } from "@/lib/pricing";
import { extensionPrice } from "@/lib/extensions";
import { COMPANY } from "@/lib/company";
import { quoteCode, validAffiliate } from "@/lib/coupons";
import { INDIAN_STATES } from "@/lib/states";
import { quoteUpgrade } from "@/lib/upgrade";
import { REFERRAL, availableDiscount, rewardDiscountOn, validInviter } from "@/lib/referrals";
import { affiliateBuyerDiscountOn } from "@/lib/affiliates";
import { fulfilFreeOrder } from "@/lib/orders";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as {
    planCode?: string; courseSlug?: string; courseSlugs?: string[]; pathSlug?: string; state?: string; currency?: string; noRefundAccepted?: boolean; coupon?: string; upgrade?: boolean; useReward?: boolean; extensionMonths?: number;
  };
  // USD (international cards) stays off until GST treatment is confirmed and
  // Razorpay international payments are enabled.
  const currency = body.currency === "USD" ? "USD" : "INR";
  if (currency === "USD" && process.env.USD_CHECKOUT_ENABLED !== "true") return NextResponse.json({ error: "usd_not_available" }, { status: 400 });
  if (body.noRefundAccepted !== true) return NextResponse.json({ error: "accept_policy" }, { status: 400 });
  const state = String(body.state ?? "");
  if (!INDIAN_STATES.includes(state)) return NextResponse.json({ error: "state_required" }, { status: 400 });

  const purchase = await resolvePurchase({ planCode: String(body.planCode ?? ""), courseSlug: body.courseSlug, courseSlugs: parseCourseSlugs(body.courseSlugs), pathSlug: body.pathSlug });
  if (!purchase) return NextResponse.json({ error: "invalid_plan" }, { status: 400 });
  // Only courses that are published and have lessons can be sold (bundles: see lib/availability).
  if (!(await purchaseAllowed(purchase.plan.type, purchase.courseNums, purchase.pathSlug))) {
    return NextResponse.json({ error: "not_available_yet" }, { status: 400 });
  }

  // Price always comes from the database, never from the browser. v2 prices
  // are FINAL and already include 18% GST; nothing is added on top.
  // Several single courses in one order: every amount is per course x qty.
  const qty = purchase.qty;
  let price = purchase.plan.price * qty;
  let couponCode: string | null = null;
  let couponType: string | null = null;
  let extraMonths = 0;
  let typedReferral: string | null = null;
  let typedInvite: string | null = null;
  if (body.coupon) {
    const q = await quoteCode(body.coupon, purchase.plan, user.id, purchase.plan.price * qty, { courseSlugs: body.courseSlugs?.length ? body.courseSlugs : body.courseSlug ? [body.courseSlug] : [], pathSlug: purchase.pathSlug });
    if (!q.ok) return NextResponse.json({ error: `coupon_${q.reason}` }, { status: 400 });
    if ("referral" in q) { typedReferral = q.referral; price = q.price * qty; }
    else if ("invite" in q) typedInvite = q.invite;
    else {
      price = q.price * qty;
      couponCode = q.code;
      couponType = q.type;
      extraMonths = q.extraMonths;
    }
  }
  // Admin coupon values are authoritative: percentage and flat discounts may
  // reduce the plan price all the way to zero. Never re-apply the plan floor.
  if (couponCode) price = Math.max(0, price);
  else if (!typedReferral) price = Math.max(purchase.plan.floorPrice * qty, price);

  // Upgrade credit: pay only the difference over a recent earlier order.
  let upgradeCredit = 0;
  let upgradeFromId: string | null = null;
  if (body.upgrade) {
    if (qty > 1) return NextResponse.json({ error: "upgrade_unavailable" }, { status: 400 });
    if (couponCode) return NextResponse.json({ error: "upgrade_no_coupon" }, { status: 400 });
    const up = await quoteUpgrade(user.id, purchase.plan, purchase.courseNums);
    if (!up) return NextResponse.json({ error: "upgrade_unavailable" }, { status: 400 });
    price = up.price;
    upgradeCredit = up.credit;
    upgradeFromId = up.fromOrderId;
  }
  // A valid affiliate link gives the buyer 10% off when no admin coupon is used.
  // Admin coupons and affiliate discounts do not stack; affiliate attribution still earns commission.
  const affiliateCode = typedReferral ?? (await validAffiliate(req.cookies.get("tra_ref")?.value, user.id));
  // Per course x qty, rounded the same way as the quote preview (avoids a ₹1 mismatch).
  if (affiliateCode && !typedReferral && !couponCode && !upgradeFromId) price -= affiliateBuyerDiscountOn(purchase.plan.price) * qty;
  // Invite-a-friend reward: 10% off this order (not with upgrade credit).
  let rewardId: string | null = null;
  let rewardDiscount = 0;
  if (body.useReward) {
    if (upgradeFromId) return NextResponse.json({ error: "reward_no_upgrade" }, { status: 400 });
    const reward = await availableDiscount(user.id);
    if (!reward) return NextResponse.json({ error: "reward_unavailable" }, { status: 400 });
    rewardDiscount = rewardDiscountOn(price);
    price -= rewardDiscount;
    rewardId = reward.id;
  }
  // Optional Learning Access Extension: never preselected, priced only from the
  // approved table on the server, added at full price after any discount on the
  // base plan (coupons, rewards and upgrade credit apply to the base plan only).
  const extMonths = body.extensionMonths === undefined || body.extensionMonths === null || body.extensionMonths === 0 ? 0 : Number(body.extensionMonths);
  let extPrice = 0;
  if (extMonths) {
    const p = purchase.plan.gstInclusive ? extensionPrice(purchase.plan.code, extMonths, qty) : null;
    if (p === null) return NextResponse.json({ error: "extension_invalid" }, { status: 400 });
    extPrice = p;
    price += extPrice;
  }
  // The friend who invited this buyer (typed code wins over the ?invite= cookie).
  const referrerId = typedInvite ?? (await validInviter(req.cookies.get(REFERRAL.cookie)?.value, user.id));
  price = Math.max(0, price);
  const gst = gstFromInclusive(price, state);
  // Free promotional orders do not require the payment gateway. Paid public
  // orders remain blocked while payments are disabled (staff can test them).
  if (!paymentsEnabled() && gst.total > 0 && !isStaff(user)) {
    return NextResponse.json({ error: "payments_off" }, { status: 403 });
  }
  if (user.state !== state) await prisma.user.update({ where: { id: user.id }, data: { state } });

  // Reserve limited coupons atomically with order creation. The advisory lock
  // serializes concurrent checkouts for the same code. Recent pending orders
  // count as reservations for 30 minutes; failed/abandoned attempts then expire.
  let order;
  try {
    order = await prisma.$transaction(async (tx) => {
      if (couponCode) {
        await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtextextended(${couponCode}, 0))`;
        const coupon = await tx.coupon.findUnique({ where: { code: couponCode } });
        if (!coupon || !coupon.active || (coupon.validTill && coupon.validTill < new Date())) {
          throw new Error("COUPON_NO_LONGER_VALID");
        }
        const reservationSince = new Date(Date.now() - 30 * 60 * 1000);
        const usageWhere = {
          couponCode,
          OR: [{ status: "PAID" as const }, { status: "PENDING" as const, createdAt: { gte: reservationSince } }],
        };
        if (coupon.maxUses != null) {
          const used = await tx.order.count({ where: usageWhere });
          if (used >= coupon.maxUses) throw new Error("COUPON_USED_UP");
        }
        if (coupon.perUserLimit > 0) {
          const mine = await tx.order.count({ where: { ...usageWhere, userId: user.id } });
          if (mine >= coupon.perUserLimit) throw new Error("COUPON_ALREADY_USED");
        }
      }
      return tx.order.create({
        data: {
          userId: user.id,
          planId: purchase.plan.id,
          mrp: purchase.plan.mrp * qty + extPrice,
          discount: Math.max(0, Math.round(purchase.plan.mrp * qty + extPrice - gst.total)),
          taxable: gst.taxable,
          cgst: gst.cgst,
          sgst: gst.sgst,
          igst: gst.igst,
          total: gst.total,
          buyerState: state,
          currency,
          noRefundAccepted: true,
          courseNums: purchase.courseNums,
          pathSlug: purchase.pathSlug,
          couponCode,
          affiliateCode,
          extraMonths,
          upgradeCredit,
          upgradeFromId,
          referrerId,
          rewardId,
          rewardDiscount,
          extensionMonths: extMonths,
          extensionPrice: extPrice,
        },
      });
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "";
    if (reason === "COUPON_USED_UP" || reason === "COUPON_ALREADY_USED" || reason === "COUPON_NO_LONGER_VALID") {
      return NextResponse.json({ error: reason.toLowerCase() }, { status: 409 });
    }
    throw error;
  }

  if (gst.total === 0) {
    await fulfilFreeOrder(order.id);
    return NextResponse.json({ free: true, orderId: order.id });
  }

  try {
    const rzp = await createRazorpayOrder({
      amountPaise: Math.round(gst.total * 100),
      receipt: order.id,
      notes: {
        order_id: order.id,
        plan_id: purchase.plan.code,
        plan_name: purchase.plan.name,
        item: purchase.label.slice(0, 200),
        validity_months: String(purchase.plan.durationMonths + purchase.plan.bonusMonths + extraMonths + extMonths),
        extension_months: String(extMonths),
        extension_inr: String(extPrice),
        tax_mode: "GST_INCLUSIVE_18",
        legal_entity: COMPANY.legalName,
        gstin: COMPANY.gstin,
      },
    });
    await prisma.order.update({ where: { id: order.id }, data: { razorpayOrderId: rzp.id } });
    return NextResponse.json({
      orderId: order.id,
      razorpayOrderId: rzp.id,
      amount: rzp.amount,
      currency: rzp.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim(),
      description: `${purchase.label}${extMonths ? ` + ${extMonths}-month access extension` : ""} (Inclusive of GST)`.slice(0, 250),
      prefill: { name: user.name, email: user.email, contact: user.mobile ?? "" },
    });
  } catch (e) {
    await prisma.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
    const notConfigured = e instanceof Error && e.message === "RAZORPAY_NOT_CONFIGURED";
    return NextResponse.json({ error: notConfigured ? "not_configured" : "gateway_error" }, { status: 503 });
  }
}
