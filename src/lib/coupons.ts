import "server-only";
import type { Coupon, Plan } from "@prisma/client";
import { prisma } from "@/lib/db";
import { validInviter } from "@/lib/referrals";

export const COUPON_TYPES = {
  percent_mrp: "Percent off MRP",
  flat: "Flat ₹ off",
  extra_month: "Extra free months",
} as const;

export type CouponQuote =
  | { ok: true; code: string; price: number; extraMonths: number; note: { hi: string; en: string } }
  | { ok: false; reason: "invalid" | "expired" | "used_up" | "not_for_plan" | "already_used" };

export const normaliseCode = (c: string) => c.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 30);

function appliesToPlan(c: Coupon, plan: Plan) {
  if (!c.appliesTo || c.appliesTo === "all") return true;
  // Comma list of plan types (SINGLE, PATH, PICK_N, ALL_ACCESS) or plan codes (single, career_path, pick_10, all_access)
  return c.appliesTo.split(",").map((x) => x.trim()).some((x) => x === plan.type || x === plan.code);
}

/**
 * Work out the price after a coupon. The price never goes below the plan's
 * floor price (the advertised final price), so percent/flat coupons only bite
 * when a plan is priced above its floor; extra-month coupons always add time.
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

  let price = plan.price;
  let extraMonths = 0;
  if (c.type === "percent_mrp") price = Math.round(plan.mrp * (1 - c.value / 100));
  else if (c.type === "flat") price = plan.price - c.value;
  else if (c.type === "extra_month") extraMonths = Math.max(0, Math.min(c.value, 12));
  price = Math.max(plan.floorPrice, Math.min(plan.price, price));

  const note =
    extraMonths > 0
      ? { hi: `${code} laga: ${extraMonths} mahine extra FREE`, en: `${code} applied: ${extraMonths} extra months FREE` }
      : price < plan.price
        ? { hi: `${code} laga: ₹${plan.price - price} aur kam`, en: `${code} applied: ₹${plan.price - price} off` }
        : { hi: `${code} laga. Aapko pehle se sabse kam (final) price mil raha hai.`, en: `${code} applied. You already get the lowest final price.` };
  return { ok: true, code, price, extraMonths, note };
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
 * affiliate's referral code (no price change; the referrer earns commission).
 */
export async function quoteCode(raw: string, plan: Plan, userId?: string): Promise<CodeQuote> {
  const q = await quoteCoupon(raw, plan, userId);
  if (q.ok || q.reason !== "invalid") return q;
  const ref = await validAffiliate(raw, userId);
  if (!ref) {
    // A friend's invite code: no price change; the friend who invited earns a reward.
    const inviter = await validInviter(raw, userId);
    if (!inviter) return q;
    const code = normaliseCode(raw);
    return {
      ok: true, invite: inviter, code, price: plan.price, extraMonths: 0,
      note: { hi: `Invite code ${code} laga. Aapke dost ko reward milega; aapko pehle se sabse kam (final) price mil raha hai.`, en: `Invite code ${code} applied. Your friend gets a reward; you already get the lowest final price.` },
    };
  }
  return {
    ok: true, referral: ref, code: ref, price: plan.price, extraMonths: 0,
    note: { hi: `Referral code ${ref} laga. Aapko pehle se sabse kam (final) price mil raha hai.`, en: `Referral code ${ref} applied. You already get the lowest final price.` },
  };
}
