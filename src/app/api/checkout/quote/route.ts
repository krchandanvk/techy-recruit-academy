import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { couponMinimumPrice, quoteCode } from "@/lib/coupons";
import { MAX_SINGLE_CART } from "@/lib/orders";

// Preview a coupon on the checkout page. The order route re-checks it.
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { planCode?: string; coupon?: string; qty?: number };
  const plan = await prisma.plan.findUnique({ where: { code: String(b.planCode ?? "") } });
  if (!plan) return NextResponse.json({ error: "invalid_plan" }, { status: 400 });
  const q = await quoteCode(String(b.coupon ?? ""), plan, user.id);
  // Several single courses in one order: the coupon applies to each course.
  const qty = plan.type === "SINGLE" ? Math.min(MAX_SINGLE_CART, Math.max(1, Math.floor(Number(b.qty) || 1))) : 1;
  if (q.ok && qty > 1) {
    const referralQuote = "referral" in q;
    const percentageCoupon = "type" in q && q.type === "percent_mrp";
    return NextResponse.json({ ...q, price: referralQuote || percentageCoupon ? q.price * qty : Math.max(couponMinimumPrice(plan) * qty, q.price * qty) });
  }
  return NextResponse.json(q);
}
