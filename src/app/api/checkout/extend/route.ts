import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser, isStaff } from "@/lib/auth";
import { extendableOrders } from "@/lib/orders";
import { createRazorpayOrder, paymentsEnabled } from "@/lib/razorpay";
import { gstFromInclusive } from "@/lib/pricing";
import { extendedExpiry, extensionPrice, isExtensionMonths } from "@/lib/extensions";
import { COMPANY } from "@/lib/company";
import { INDIAN_STATES } from "@/lib/states";

/**
 * Learning Access Extension bought later from the dashboard. Creates an
 * extension-only order for an earlier paid order; on payment (same verify +
 * webhook flow as any order) the access is pushed forward from its current
 * expiry. Price comes only from the approved server table.
 */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!paymentsEnabled() && !(user && isStaff(user))) return NextResponse.json({ error: "payments_off" }, { status: 403 });
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as { orderId?: string; months?: number; state?: string; noRefundAccepted?: boolean };
  if (body.noRefundAccepted !== true) return NextResponse.json({ error: "accept_policy" }, { status: 400 });
  const state = String(body.state ?? "");
  if (!INDIAN_STATES.includes(state)) return NextResponse.json({ error: "state_required" }, { status: 400 });
  const months = Number(body.months);
  if (!isExtensionMonths(months)) return NextResponse.json({ error: "extension_invalid" }, { status: 400 });
  const orderId = String(body.orderId ?? "");
  if (!orderId) return NextResponse.json({ error: "extension_unavailable" }, { status: 400 });

  // Ownership, plan and current access are re-checked here, never trusted from the page.
  const [target] = await extendableOrders(user.id, orderId);
  if (!target) return NextResponse.json({ error: "extension_unavailable" }, { status: 400 });
  const base = await prisma.order.findUniqueOrThrow({ where: { id: target.orderId }, select: { planId: true, courseNums: true, pathSlug: true } });
  const price = extensionPrice(target.planCode, months, target.qty);
  if (price === null) return NextResponse.json({ error: "extension_invalid" }, { status: 400 });

  const gst = gstFromInclusive(price, state);
  if (user.state !== state) await prisma.user.update({ where: { id: user.id }, data: { state } });

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      planId: base.planId,
      mrp: price,
      discount: 0,
      taxable: gst.taxable,
      cgst: gst.cgst,
      sgst: gst.sgst,
      igst: gst.igst,
      total: gst.total,
      buyerState: state,
      currency: "INR",
      noRefundAccepted: true,
      courseNums: base.courseNums,
      pathSlug: base.pathSlug,
      extensionMonths: months,
      extensionPrice: price,
      extendsOrderId: target.orderId,
    },
  });

  const newExpiry = extendedExpiry(target.currentExpiry, months);
  try {
    const rzp = await createRazorpayOrder({
      amountPaise: Math.round(gst.total * 100),
      receipt: order.id,
      notes: {
        order_id: order.id,
        plan_id: target.planCode,
        plan_name: target.planName,
        item: `Learning access extension: ${target.label}`.slice(0, 200),
        extension_months: String(months),
        extends_order_id: target.orderId,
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
      description: `${months}-month access extension: ${target.label} (Inclusive of GST)`.slice(0, 250),
      newExpiry: newExpiry.toISOString(),
      prefill: { name: user.name, email: user.email, contact: user.mobile ?? "" },
    });
  } catch (e) {
    await prisma.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
    const notConfigured = e instanceof Error && e.message === "RAZORPAY_NOT_CONFIGURED";
    return NextResponse.json({ error: notConfigured ? "not_configured" : "gateway_error" }, { status: 503 });
  }
}
