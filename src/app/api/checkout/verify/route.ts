import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { fulfilOrder } from "@/lib/orders";
import { verifyPaymentSignature } from "@/lib/razorpay";

// Called by the browser after Razorpay checkout succeeds.
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });

  const b = (await req.json().catch(() => ({}))) as {
    razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string;
  };
  if (!b.razorpay_order_id || !b.razorpay_payment_id || !b.razorpay_signature) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const order = await prisma.order.findUnique({ where: { razorpayOrderId: b.razorpay_order_id } });
  if (!order || order.userId !== user.id) return NextResponse.json({ error: "order_not_found" }, { status: 404 });

  if (!verifyPaymentSignature(b.razorpay_order_id, b.razorpay_payment_id, b.razorpay_signature)) {
    return NextResponse.json({ error: "bad_signature" }, { status: 400 });
  }

  await fulfilOrder(order.id, { razorpayPaymentId: b.razorpay_payment_id, signatureVerified: true });
  return NextResponse.json({ ok: true, orderId: order.id });
}
