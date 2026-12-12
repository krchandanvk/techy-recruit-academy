import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { fulfilOrder } from "@/lib/orders";
import { verifyWebhookSignature } from "@/lib/razorpay";

// Backup path: grants access even if the buyer closes the browser right after paying.
export async function POST(req: NextRequest) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  if (!verifyWebhookSignature(raw, signature)) return NextResponse.json({ error: "bad_signature" }, { status: 400 });

  const event = JSON.parse(raw) as {
    event: string;
    payload?: { payment?: { entity?: { id: string; order_id: string; method?: string; status?: string } } };
  };
  const p = event.payload?.payment?.entity;
  if (!p?.order_id) return NextResponse.json({ ok: true });

  const order = await prisma.order.findUnique({ where: { razorpayOrderId: p.order_id } });
  if (!order) return NextResponse.json({ ok: true });

  if (event.event === "payment.captured" || event.event === "order.paid") {
    // The webhook body signature was verified above, so record it as verified.
    await fulfilOrder(order.id, { razorpayPaymentId: p.id, method: p.method, raw: event, signatureVerified: true });
  } else if (event.event === "payment.failed" && !order.fulfilledAt) {
    await prisma.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
  }
  return NextResponse.json({ ok: true });
}
