import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { couponMinimumPrice, quoteCode, validAffiliate } from "@/lib/coupons";
import { AFFILIATE, affiliateBuyerDiscountOn } from "@/lib/affiliates";
import { MAX_SINGLE_CART } from "@/lib/orders";

// Preview a coupon on the checkout page. The order route re-checks it.
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { planCode?: string; coupon?: string; qty?: number; courseSlug?: string; courseSlugs?: string[]; pathSlug?: string };
  const plan = await prisma.plan.findUnique({ where: { code: String(b.planCode ?? "") } });
  if (!plan) return NextResponse.json({ error: "invalid_plan" }, { status: 400 });
  const qty = plan.type === "SINGLE" ? Math.min(MAX_SINGLE_CART, Math.max(1, Math.floor(Number(b.qty) || 1))) : 1;
  // If no code was typed, preview the affiliate referral captured from ?ref=CODE.
  // The order endpoint independently validates the same cookie and recalculates the amount.
  if (!String(b.coupon ?? "").trim()) {
    const affiliateCode = await validAffiliate(req.cookies.get("tra_ref")?.value, user.id);
    if (affiliateCode) {
      const unitPrice = plan.price - affiliateBuyerDiscountOn(plan.price);
      return NextResponse.json({
        ok: true,
        referral: affiliateCode,
        code: affiliateCode,
        type: "affiliate",
        price: unitPrice * qty,
        extraMonths: 0,
        note: {
          hi: `Affiliate link applied: ${AFFILIATE.buyerDiscountPct}% discount mila.`,
          en: `Affiliate link applied: ${AFFILIATE.buyerDiscountPct}% off.`,
        },
      });
    }
    return NextResponse.json({ ok: false, reason: "invalid" });
  }
  const q = await quoteCode(String(b.coupon), plan, user.id, plan.price * qty, { courseSlugs: b.courseSlugs?.length ? b.courseSlugs : b.courseSlug ? [b.courseSlug] : [], pathSlug: b.pathSlug });
  // Several single courses in one order: the coupon applies to each course.
  if (q.ok && qty > 1) {
    const referralQuote = "referral" in q;
    const percentageCoupon = "type" in q && q.type === "percent_mrp";
    return NextResponse.json({ ...q, price: referralQuote || percentageCoupon ? q.price * qty : Math.max(couponMinimumPrice(plan) * qty, q.price * qty) });
  }
  return NextResponse.json(q);
}
