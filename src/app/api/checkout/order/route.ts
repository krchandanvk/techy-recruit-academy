import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { resolvePurchase } from "@/lib/orders";
import { createRazorpayOrder, paymentsEnabled } from "@/lib/razorpay";
import { gstBreakup } from "@/lib/pricing";
import { quoteCoupon, validAffiliate } from "@/lib/coupons";
import { INDIAN_STATES } from "@/lib/states";
import { quoteUpgrade } from "@/lib/upgrade";

export async function POST(req: NextRequest) {
  if (!paymentsEnabled()) return NextResponse.json({ error: "payments_off" }, { status: 403 });
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as {
    planCode?: string; courseSlug?: string; pathSlug?: string; state?: string; noRefundAccepted?: boolean; coupon?: string; upgrade?: boolean;
  };
  if (body.noRefundAccepted !== true) return NextResponse.json({ error: "accept_policy" }, { status: 400 });
  const state = String(body.state ?? "");
  if (!INDIAN_STATES.includes(state)) return NextResponse.json({ error: "state_required" }, { status: 400 });

  const purchase = await resolvePurchase({ planCode: String(body.planCode ?? ""), courseSlug: body.courseSlug, pathSlug: body.pathSlug });
  if (!purchase) return NextResponse.json({ error: "invalid_plan" }, { status: 400 });

  // Price always comes from the database, never from the browser.
  let taxable = purchase.plan.price;
  let couponCode: string | null = null;
  let extraMonths = 0;
  if (body.coupon) {
    const q = await quoteCoupon(body.coupon, purchase.plan, user.id);
    if (!q.ok) return NextResponse.json({ error: `coupon_${q.reason}` }, { status: 400 });
    taxable = q.price;
    couponCode = q.code;
    extraMonths = q.extraMonths;
  }
  taxable = Math.max(purchase.plan.floorPrice, taxable);

  // Upgrade credit: pay only the difference over a recent earlier order.
  let upgradeCredit = 0;
  let upgradeFromId: string | null = null;
  if (body.upgrade) {
    if (couponCode) return NextResponse.json({ error: "upgrade_no_coupon" }, { status: 400 });
    const up = await quoteUpgrade(user.id, purchase.plan, purchase.courseNums);
    if (!up) return NextResponse.json({ error: "upgrade_unavailable" }, { status: 400 });
    taxable = up.price;
    upgradeCredit = up.credit;
    upgradeFromId = up.fromOrderId;
  }
  const affiliateCode = await validAffiliate(req.cookies.get("tra_ref")?.value);
  const gst = gstBreakup(taxable, state);
  if (user.state !== state) await prisma.user.update({ where: { id: user.id }, data: { state } });

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      planId: purchase.plan.id,
      mrp: purchase.plan.mrp,
      discount: purchase.plan.mrp - taxable,
      taxable,
      cgst: gst.cgst,
      sgst: gst.sgst,
      igst: gst.igst,
      total: gst.total,
      buyerState: state,
      noRefundAccepted: true,
      courseNums: purchase.courseNums,
      pathSlug: purchase.pathSlug,
      couponCode,
      affiliateCode,
      extraMonths,
      upgradeCredit,
      upgradeFromId,
    },
  });

  try {
    const rzp = await createRazorpayOrder({
      amountPaise: Math.round(gst.total * 100),
      receipt: order.id,
      notes: { orderId: order.id, plan: purchase.plan.code, item: purchase.label.slice(0, 200) },
    });
    await prisma.order.update({ where: { id: order.id }, data: { razorpayOrderId: rzp.id } });
    return NextResponse.json({
      orderId: order.id,
      razorpayOrderId: rzp.id,
      amount: rzp.amount,
      currency: rzp.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      description: purchase.label,
      prefill: { name: user.name, email: user.email, contact: user.mobile ?? "" },
    });
  } catch (e) {
    await prisma.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
    const notConfigured = e instanceof Error && e.message === "RAZORPAY_NOT_CONFIGURED";
    return NextResponse.json({ error: notConfigured ? "not_configured" : "gateway_error" }, { status: 503 });
  }
}
