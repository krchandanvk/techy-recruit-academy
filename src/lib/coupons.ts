import "server-only";
import type { Coupon, Plan } from "@prisma/client";
import { prisma } from "@/lib/db";
import { validInviter } from "@/lib/referrals";
import { AFFILIATE, affiliateBuyerDiscountOn } from "@/lib/affiliates";

export const MAX_COUPON_DISCOUNT_PERCENT = 99;

export function couponMinimumPrice(plan: Plan) {
  return Math.ceil(plan.price * (1 - MAX_COUPON_DISCOUNT_PERCENT / 100));
}

export const COUPON_TYPES = {
  percent_mrp: "Percent off selling price",
  flat: "Flat ₹ off",
  extra_month: "Extra free months",
} as const;

export type CouponQuote =
  | { ok: true; code: string; type: string; price: number; extraMonths: number; note: { hi: string; en: string } }
  | { ok: false; reason: "invalid" | "expired" | "used_up" | "not_for_plan" | "already_used" };

export const normaliseCode = (c: string) => c.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 30);

function appliesToPlan(c: Coupon, plan: Plan) {
  if (!c.appliesTo || c.appliesTo === "all") return true;
  return c.appliesTo.split(",").map((x) => x.trim()).some((x) => x === plan.type || x === plan.code);
}

/**
 * Coupons discount the already-advertised GST-inclusive selling price.
 * Admins may set percentage coupons up to 99%; flat coupons retain the 10% price floor; extra-month coupons
 * remain non-monetary. The same quote is recomputed by the order endpoint.
 */
export async function quoteCoupon(rawCode: string, plan: Plan, userId?: string): Promise<CouponQuote> {
  const code = normaliseCode(rawCode);
  const c = code ? await prisma.coupon.findUnique({ where: { code } }) : null;
  if (!c || !c.active) return { ok: false, reason: "invalid" };
  if (c.validTill && c.validTill < new Date()) return { ok: false, reason: "expired" };
  if (!appliesToPlan(c, plan)) return { ok: false, reason: "not_for_plan" };

  if (c.maxUses != null) {
    const used = await prisma.order.count({ where: { couponCode: code, status: "PAID" } });
    if (used >= c.maxUses) return { ok: false, reason: "used_up" };
  }
  if (userId && c.perUserLimit > 0) {
    const mine = await prisma.order.count({ where: { couponCode: code, status: "PAID", userId } });
    if (mine >= c.perUserLimit) return { ok: false, reason: "already_used" };
  }

  const maxDiscount = plan.price - couponMinimumPrice(plan);
  let price = plan.price;
  let extraMonths = 0;
  if (c.type === "percent_mrp") {
    const requested = Math.round(plan.price * Math.min(c.value, MAX_COUPON_DISCOUNT_PERCENT) / 100);
    price = plan.price - requested;
  } else if (c.type === "flat") {
    price = plan.price - Math.min(maxDiscount, c.value);
  } else if (c.type === "extra_month") {
    extraMonths = Math.max(0, Math.min(c.value, 12));
  }
  price = c.type === "percent_mrp" ? Math.max(1, Math.min(plan.price, price)) : Math.max(couponMinimumPrice(plan), Math.min(plan.price, price));

  const discount = plan.price - price;
  const note =
    extraMonths > 0
      ? { hi: `${code} laga: ${extraMonths} mahine extra FREE`, en: `${code} applied: ${extraMonths} extra months FREE` }
      : discount > 0
        ? { hi: `${code} laga: ₹${discount} discount`, en: `${code} applied: ₹${discount} off` }
        : { hi: `${code} laga, lekin is plan par monetary discount available nahi hai.`, en: `${code} applied, but no monetary discount is available for this plan.` };
  return { ok: true, code, type: c.type, price, extraMonths, note };
}

/**
 * Affiliate code (from the ?ref= cookie or typed at checkout), only if it
 * belongs to an approved, active affiliate who is not the buyer.
 */
export async function validAffiliate(raw: string | undefined, buyerId?: string) {
  const code = raw ? normaliseCode(raw) : "";
  if (!code) return null;
  const a = await prisma.affiliate.findUnique({ where: { code } });
  if (!a || !a.active || a.status !== "APPROVED") return null;
  if (buyerId && a.userId === buyerId) return null;
  return a.code;
}

export type CodeQuote =
  | CouponQuote
  | { ok: true; referral: string; code: string; price: number; extraMonths: 0; note: { hi: string; en: string } }
  | { ok: true; invite: string; code: string; price: number; extraMonths: 0; note: { hi: string; en: string } };

/**
 * What the buyer typed in "Coupon or referral code": a coupon first, else an
 * affiliate referral code (10% buyer discount); invite code rewards the inviter.
 */
export async function quoteCode(raw: string, plan: Plan, userId?: string): Promise<CodeQuote> {
  const q = await quoteCoupon(raw, plan, userId);
  if (q.ok || q.reason !== "invalid") return q;
  const ref = await validAffiliate(raw, userId);
  if (!ref) {
    const inviter = await validInviter(raw, userId);
    if (!inviter) return q;
    const code = normaliseCode(raw);
    return {
      ok: true, invite: inviter, code, price: plan.price, extraMonths: 0,
      note: { hi: `Invite code ${code} laga. Aapke dost ko reward milega; aapko pehle se sabse kam (final) price mil raha hai.`, en: `Invite code ${code} applied. Your friend gets a reward; you already get the lowest final price.` },
    };
  }
  return {
    ok: true, referral: ref, code: ref, price: plan.price - affiliateBuyerDiscountOn(plan.price), extraMonths: 0,
    note: { hi: `Affiliate code ${ref} applied: ${AFFILIATE.buyerDiscountPct}% discount mila.`, en: `Affiliate code ${ref} applied: ${AFFILIATE.buyerDiscountPct}% off for you.` },
  };
}
