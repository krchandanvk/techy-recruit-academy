import "server-only";
import type { Plan } from "@prisma/client";
import { prisma } from "@/lib/db";
import { CAREER_PATHS, COURSES, getCourse } from "@/data/courses";

export type PurchaseInput = { planCode: string; courseSlug?: string | null; pathSlug?: string | null };
export type ResolvedPurchase = { plan: Plan; courseNums: number[]; pathSlug: string | null; label: string };

/** Turn what the buyer picked into a plan and the exact courses it unlocks. */
export async function resolvePurchase(input: PurchaseInput): Promise<ResolvedPurchase | null> {
  const plan = await prisma.plan.findUnique({ where: { code: input.planCode } });
  if (!plan || !plan.isActive) return null;

  if (plan.type === "SINGLE") {
    const course = input.courseSlug ? getCourse(input.courseSlug) : undefined;
    if (!course) return null;
    return { plan, courseNums: [course.num], pathSlug: null, label: course.title };
  }
  if (plan.type === "PATH") {
    const path = CAREER_PATHS.find((p) => p.slug === input.pathSlug);
    if (!path) return null;
    return { plan, courseNums: path.courseNums, pathSlug: path.slug, label: `${path.name} career path` };
  }
  if (plan.type === "ALL_ACCESS") {
    return { plan, courseNums: COURSES.map((c) => c.num), pathSlug: null, label: "All-Access (all 50 courses)" };
  }
  return null; // Pick-N credit plans come in the next step
}

export function addMonths(date: Date, months: number) {
  const d = new Date(date);
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() < day) d.setDate(0); // e.g. 31 Jan + 1 month -> 28/29 Feb
  return d;
}

/**
 * Mark an order paid and grant access exactly once (safe to call from both the
 * checkout callback and the webhook). Renewals stack on top of current access.
 */
export async function fulfilOrder(orderId: string, payment: { razorpayPaymentId: string; method?: string | null; raw?: unknown; signatureVerified: boolean }) {
  return prisma.$transaction(async (tx) => {
    const claimed = await tx.order.updateMany({
      where: { id: orderId, fulfilledAt: null },
      data: { status: "PAID", fulfilledAt: new Date() },
    });

    await tx.payment.upsert({
      where: { razorpayPaymentId: payment.razorpayPaymentId },
      update: { signatureVerified: payment.signatureVerified || undefined },
      create: {
        orderId,
        razorpayPaymentId: payment.razorpayPaymentId,
        signatureVerified: payment.signatureVerified,
        method: payment.method ?? null,
        capturedAt: new Date(),
        rawWebhook: payment.raw === undefined ? undefined : (payment.raw as object),
      },
    });

    if (claimed.count === 0) return { granted: false };

    const order = await tx.order.findUniqueOrThrow({ where: { id: orderId }, include: { plan: true } });
    const months = order.plan.durationMonths + order.plan.bonusMonths;
    const now = new Date();

    for (const courseNum of order.courseNums) {
      const current = await tx.entitlement.findFirst({
        where: { userId: order.userId, courseNum, status: "ACTIVE", expiryAt: { gt: now } },
        orderBy: { expiryAt: "desc" },
      });
      const startAt = current ? current.expiryAt : now;
      await tx.entitlement.create({
        data: { userId: order.userId, courseNum, source: "ORDER", orderId: order.id, startAt, expiryAt: addMonths(startAt, months) },
      });
    }
    return { granted: true };
  });
}
