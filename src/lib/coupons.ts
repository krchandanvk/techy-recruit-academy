import "server-only";
import type { Coupon, Plan } from "@prisma/client";
import { prisma } from "@/lib/db";
import { validInviter } from "@/lib/referrals";
import { AFFILIATE, affiliateBuyerDiscountOn } from "@/lib/affiliates";

export const MAX_COUPON_DISCOUNT_PERCENT = 100;

// Admin coupons may fully comp a course. This helper remains for callers that
// need the coupon minimum; coupon discounts themselves have no price floor.
export function couponMinimumPrice(_plan: Plan) {
  return 0;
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

type CouponRules = { plans?: string[]; courses?: string[]; paths?: string[]; validFrom?: string | null; eligibility?: "all" | "new" | "existing"; emails?: string[]; minCart?: number; revoked?: boolean };
type CouponContext = { courseSlugs?: string[]; pathSlug?: string | null };

function couponRules(c: Coupon): CouponRules | null {
  if (!c.appliesTo?.startsWith("{")) return null;
  try { return JSON.parse(c.appliesTo) as CouponRules; } catch { return null; }
}

function appliesToPlan(c: Coupon, plan: Plan, rules: CouponRules | null) {
  const plans = rules?.plans?.length ? rules.plans : (!c.appliesTo || c.appliesTo === "all" || rules ? [] : c.appliesTo.split(",").map((x) => x.trim()));
  return plans.length === 0 || plans.some((x) => x === plan.type || x === plan.code);
}

/**
 * Coupons discount the already-advertised GST-inclusive selling price.
 * Admins may set percentage coupons up to 100%, and flat coupons may reduce
 * the selling price to zero. Extra-month coupons remain non-monetary. The same
 * quote is recomputed by the order endpoint.
 */
export async function quoteCoupon(rawCode: string, plan: Plan, userId?: string, cartValue = plan.price, context: CouponContext = {}): Promise<CouponQuote> {
  const code = normaliseCode(rawCode);
  const c = code ? await prisma.coupon.findUnique({ where: { code } }) : null;
  if (!c || !c.active) return { ok: false, reason: "invalid" };
  const now = new Date();
  if (c.validTill && c.validTill < now) return { ok: false, reason: "expired" };
  const rules = couponRules(c);
  if (rules?.revoked) return { ok: false, reason: "invalid" };
  if (rules?.validFrom && new Date(rules.validFrom) > now) return { ok: false, reason: "invalid" };
  if (!appliesToPlan(c, plan, rules)) return { ok: false, reason: "not_for_plan" };
  if (rules?.courses?.length && (!context.courseSlugs?.length || !context.courseSlugs.every((slug) => rules.courses!.includes(slug)))) return { ok: false, reason: "not_for_plan" };
  if (rules?.paths?.length && (!context.pathSlug || !rules.paths.includes(context.pathSlug))) return { ok: false, reason: "not_for_plan" };
  if (rules?.minCart && cartValue < rules.minCart) return { ok: false, reason: "not_for_plan" };
  if (userId && rules) {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true } });
    if (rules.emails?.length && !rules.emails.some((email) => email.toLowerCase() === user?.email.toLowerCase())) return { ok: false, reason: "not_for_plan" };
    if (rules.eligibility && rules.eligibility !== "all") {
      const priorPaid = await prisma.order.count({ where: { userId, status: "PAID" } });
      if (rules.eligibility === "new" && priorPaid > 0) return { ok: false, reason: "not_for_plan" };
      if (rules.eligibility === "existing" && priorPaid === 0) return { ok: false, reason: "not_for_plan" };
    }
  }

  const reservationSince = new Date(Date.now() - 30 * 60 * 1000);
  const activeReservations = { OR: [{ status: "PAID" as const }, { status: "PENDING" as const, createdAt: { gte: reservationSince } }] };
  if (c.maxUses != null) {
    const used = await prisma.order.count({ where: { couponCode: code, ...activeReservations } });
    if (used >= c.maxUses) return { ok: false, reason: "used_up" };
  }
  if (userId && c.perUserLimit > 0) {
    const mine = await prisma.order.count({ where: { couponCode: code, userId, ...activeReservations } });
    if (mine >= c.perUserLimit) return { ok: false, reason: "already_used" };
  }

  let price = plan.price;
  let extraMonths = 0;
  if (c.type === "percent_mrp") {
    const requested = Math.round(plan.price * Math.min(c.value, MAX_COUPON_DISCOUNT_PERCENT) / 100);
    price = plan.price - requested;
  } else if (c.type === "flat") {
    price = plan.price - Math.min(plan.price, c.value);
  } else if (c.type === "extra_month") {
    extraMonths = Math.max(0, Math.min(c.value, 12));
  }
  price = Math.max(0, Math.min(plan.price, price));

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
export async function quoteCode(raw: string, plan: Plan, userId?: string, cartValue = plan.price, context: CouponContext = {}): Promise<CodeQuote> {
  const q = await quoteCoupon(raw, plan, userId, cartValue, context);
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
