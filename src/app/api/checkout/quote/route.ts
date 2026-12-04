import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { quoteCoupon } from "@/lib/coupons";

// Preview a coupon on the checkout page. The order route re-checks it.
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { planCode?: string; coupon?: string };
  const plan = await prisma.plan.findUnique({ where: { code: String(b.planCode ?? "") } });
  if (!plan) return NextResponse.json({ error: "invalid_plan" }, { status: 400 });
  return NextResponse.json(await quoteCoupon(String(b.coupon ?? ""), plan, user.id));
}
