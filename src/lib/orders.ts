import "server-only";
import type { Plan, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { CAREER_PATHS, COURSES, getCourse } from "@/data/courses";
import { recordCommission } from "@/lib/affiliates";
import { settleReferral } from "@/lib/referrals";
import { emailInviteReward, emailPaymentSuccess } from "@/lib/email";
import { after } from "next/server";
import { extensionAvailable } from "@/lib/extensions";

export type PurchaseInput = { planCode: string; courseSlug?: string | null; courseSlugs?: string[] | null; pathSlug?: string | null };
/** qty: how many units of the plan are bought (several single courses in one order). */
export type ResolvedPurchase = { plan: Plan; courseNums: number[]; pathSlug: string | null; label: string; qty: number };

/** Most single courses in one order; from 4 courses the Career Course or Pick Any 10 is the better deal. */
export const MAX_SINGLE_CART = 6;

/** "a,b,c" (query string) or an array into a clean list of course slugs. */
export function parseCourseSlugs(raw: unknown): string[] {
  const list = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(",") : [];
  return [...new Set(list.map((s) => String(s).trim()).filter(Boolean))];
}

/** Turn what the buyer picked into a plan and the exact courses it unlocks. */
export async function resolvePurchase(input: PurchaseInput): Promise<ResolvedPurchase | null> {
  const plan = await prisma.plan.findUnique({ where: { code: input.planCode } });
  if (!plan || !plan.isActive) return null;

  if (plan.type === "SINGLE") {
    const slugs = parseCourseSlugs(input.courseSlugs?.length ? input.courseSlugs : input.courseSlug ? [input.courseSlug] : []);
    if (!slugs.length || slugs.length > MAX_SINGLE_CART) return null;
    const courses = slugs.map((s) => getCourse(s));
    if (courses.some((c) => !c)) return null;
    const list = courses as NonNullable<(typeof courses)[number]>[];
    const label = list.length === 1 ? list[0].title : `${list.length} courses: ${list.map((c) => c.title).join(", ")}`;
    return { plan, courseNums: list.map((c) => c.num), pathSlug: null, label, qty: list.length };
  }
  if (plan.type === "PATH") {
    const path = CAREER_PATHS.find((p) => p.slug === input.pathSlug);
    if (!path) return null;
    return { plan, courseNums: path.courseNums, pathSlug: path.slug, label: `${path.name} Career Course`, qty: 1 };
  }
  if (plan.type === "ALL_ACCESS") {
    return { plan, courseNums: COURSES.map((c) => c.num), pathSlug: null, label: `All-Access (all ${COURSES.length} courses)`, qty: 1 };
  }
  if (plan.type === "PICK_N" && plan.credits) {
    // Credits are granted on payment; the student picks courses afterwards.
    return { plan, courseNums: [], pathSlug: null, label: `Pick Any ${plan.credits} (${plan.credits} course credits)`, qty: 1 };
  }
  return null;
}

/** Name of what an order bought, for emails, invoices and the admin list. */
export function singleOrderTitle(courseNums: number[]) {
  const titles = courseNums.map((n) => COURSES.find((c) => c.num === n)?.title).filter(Boolean) as string[];
  if (titles.length <= 1) return titles[0] ?? "Single course";
  return `${titles.length} courses: ${titles.join(", ")}`;
}

/** Indian financial year label (April to March) in IST, e.g. "26-27". */
export function financialYear(d: Date) {
  const ist = new Date(d.getTime() + 330 * 60 * 1000);
  const y = ist.getUTCFullYear();
  const start = ist.getUTCMonth() >= 3 ? y : y - 1;
  return `${String(start).slice(2)}-${String(start + 1).slice(2)}`;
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
  const result = await grantOrder(orderId, payment);
  // Confirmation email once, after the response (never blocks or breaks access).
  if (result.granted) {
    try { after(() => sendPaymentEmail(orderId)); } catch { await sendPaymentEmail(orderId); }
    const inviterId = "inviterId" in result ? result.inviterId : null;
    if (inviterId) {
      try { after(() => sendInviteRewardEmail(inviterId)); } catch { await sendInviteRewardEmail(inviterId); }
    }
  }
  return result;
}

/** Fulfil a fully discounted order without inventing a gateway payment record. */
export async function fulfilFreeOrder(orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId }, select: { total: true, status: true } });
  if (!order || order.total !== 0 || order.status !== "PENDING") throw new Error("FREE_ORDER_NOT_ELIGIBLE");
  const result = await grantOrder(orderId, null);
  if (result.granted) {
    try { after(() => sendPaymentEmail(orderId)); } catch { await sendPaymentEmail(orderId); }
    const inviterId = "inviterId" in result ? result.inviterId : null;
    if (inviterId) {
      try { after(() => sendInviteRewardEmail(inviterId)); } catch { await sendInviteRewardEmail(inviterId); }
    }
  }
  return result;
}

async function sendPaymentEmail(orderId: string) {
  const o = await prisma.order.findUnique({ where: { id: orderId }, include: { plan: true, user: true } });
  if (!o) return;
  const path = o.pathSlug ? CAREER_PATHS.find((p) => p.slug === o.pathSlug) : null;
  const label =
    o.plan.type === "SINGLE" && o.courseNums[0] ? `${o.courseNums.length > 1 ? singleOrderTitle(o.courseNums) : getCourseByNum(o.courseNums[0])} (${o.plan.name})`
    : path ? `${path.name} Career Course`
    : o.plan.name;
  const fullLabel = o.extendsOrderId ? `Learning access extension (+${o.extensionMonths} months): ${label}`
    : o.extensionMonths > 0 ? `${label} + ${o.extensionMonths}-month access extension` : label;
  await emailPaymentSuccess({
    to: o.user.email, name: o.user.name.split(" ")[0], label: fullLabel,
    amount: `₹${o.total.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`,
    invoiceNo: o.invoiceNo, orderId: o.id, isCredits: o.plan.type === "PICK_N" && !o.extendsOrderId,
  });
}

async function sendInviteRewardEmail(inviterId: string) {
  const u = await prisma.user.findUnique({ where: { id: inviterId } });
  if (!u) return;
  await emailInviteReward({ to: u.email, name: u.name.split(" ")[0] });
}

const getCourseByNum = (n: number) => COURSES.find((c) => c.num === n)?.title ?? `Course ${n}`;

async function grantOrder(orderId: string, payment: { razorpayPaymentId: string; method?: string | null; raw?: unknown; signatureVerified: boolean } | null) {
  return prisma.$transaction(async (tx) => {
    const claimed = await tx.order.updateMany({
      where: { id: orderId, fulfilledAt: null },
      data: { status: "PAID", fulfilledAt: new Date() },
    });

    if (payment) {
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
    }

    if (claimed.count === 0) return { granted: false };

    // GST invoice number: one running sequence, labelled by Indian financial year.
    const [{ n }] = await tx.$queryRaw<{ n: bigint }[]>`SELECT nextval('invoice_seq') AS n`;
    const issued = new Date();
    await tx.order.update({
      where: { id: orderId },
      data: { invoiceNo: `TRA/${financialYear(issued)}/${String(n).padStart(6, "0")}`, invoiceDate: issued },
    });

    const order = await tx.order.findUniqueOrThrow({ where: { id: orderId }, include: { plan: true } });

    // Upgrade: mark the earlier order as used so its credit can't be spent twice.
    // If a parallel upgrade already used it, access is still granted (they paid).
    if (order.upgradeFromId) {
      await tx.order.updateMany({ where: { id: order.upgradeFromId, upgradedToId: null }, data: { upgradedToId: order.id } });
    }
    // Affiliate referral: 10% of the ex-GST value, once per order.
    await recordCommission(tx, order);
    // Invite-a-friend: reward the inviter (friend's first order); spend a used 10% reward.
    const inviterId = await settleReferral(tx, order);
    // Extension-only order (bought later from the dashboard): push the existing
    // access forward from its current expiry; progress, notes, tests and
    // certificates are untouched because nothing is deleted or re-created.
    if (order.extendsOrderId) {
      await extendOrderAccess(tx, order.userId, order.extendsOrderId, order.extensionMonths);
      return { granted: true, inviterId };
    }
    // Base plan months + coupon bonus + optional extension bought at checkout.
    const months = order.plan.durationMonths + order.plan.bonusMonths + order.extraMonths + order.extensionMonths;
    const now = new Date();

    if (order.plan.type === "PICK_N" && order.plan.credits) {
      await tx.planCredit.create({
        data: { userId: order.userId, orderId: order.id, total: order.plan.credits, expiryAt: addMonths(now, months) },
      });
      return { granted: true, inviterId };
    }

    for (const courseNum of order.courseNums) {
      const current = await tx.entitlement.findFirst({
        where: { userId: order.userId, courseNum, status: "ACTIVE", expiryAt: { gt: now } },
        orderBy: { expiryAt: "desc" },
      });
      const startAt = current ? current.expiryAt : now;
      await tx.entitlement.create({
        data: { userId: order.userId, courseNum, source: order.upgradeFromId ? "UPGRADE" : "ORDER", orderId: order.id, startAt, expiryAt: addMonths(startAt, months) },
      });
    }
    return { granted: true, inviterId };
  });
}

/**
 * Spend one credit on a course. Uses the credit that expires first; the course
 * stays open until that credit's plan ends. Returns false when no credit is left.
 */
export async function claimCredit(userId: string, courseNum: number) {
  return prisma.$transaction(async (tx) => {
    const now = new Date();
    const active = await tx.entitlement.findFirst({ where: { userId, courseNum, status: "ACTIVE", expiryAt: { gt: now } } });
    if (active) return { ok: false as const, reason: "already" as const };

    const credits = await tx.planCredit.findMany({ where: { userId, expiryAt: { gt: now } }, orderBy: { expiryAt: "asc" } });
    const credit = credits.find((c) => c.used < c.total);
    if (!credit) return { ok: false as const, reason: "none" as const };

    // Conditional update so two clicks cannot spend the same credit twice.
    const spent = await tx.planCredit.updateMany({ where: { id: credit.id, used: credit.used }, data: { used: { increment: 1 } } });
    if (spent.count === 0) return { ok: false as const, reason: "retry" as const };

    await tx.entitlement.create({
      data: { userId, courseNum, source: "CREDIT", orderId: credit.orderId, startAt: now, expiryAt: credit.expiryAt },
    });
    return { ok: true as const };
  });
}

export async function creditsLeft(userId: string) {
  const credits = await prisma.planCredit.findMany({ where: { userId, expiryAt: { gt: new Date() } } });
  return credits.reduce((n, c) => n + Math.max(0, c.total - c.used), 0);
}

/**
 * Add months to everything an earlier order unlocked, counted from the current
 * expiry (or from now if it has already ended). Pick Any 10: the credit pool
 * and every course claimed from it. Other plans: each course's latest access.
 */
export async function extendOrderAccess(tx: Prisma.TransactionClient, userId: string, orderId: string, months: number) {
  if (months <= 0) return false;
  const now = new Date();
  const credit = await tx.planCredit.findFirst({ where: { orderId, userId } });
  if (credit) {
    const from = credit.expiryAt > now ? credit.expiryAt : now;
    await tx.planCredit.update({ where: { id: credit.id }, data: { expiryAt: addMonths(from, months) } });
  }
  const base = await tx.order.findFirst({ where: { id: orderId, userId }, select: { courseNums: true } });
  const fromOrder = await tx.entitlement.findMany({ where: { userId, orderId }, select: { courseNum: true } });
  const nums = [...new Set([...(base?.courseNums ?? []), ...fromOrder.map((e) => e.courseNum)])];
  for (const courseNum of nums) {
    const latest = await tx.entitlement.findFirst({
      where: { userId, courseNum, status: { in: ["ACTIVE", "EXPIRED"] } },
      orderBy: { expiryAt: "desc" },
    });
    if (!latest) continue;
    const from = latest.expiryAt > now ? latest.expiryAt : now;
    await tx.entitlement.update({ where: { id: latest.id }, data: { expiryAt: addMonths(from, months), status: "ACTIVE" } });
  }
  return !!credit || nums.length > 0;
}

export type ExtendableOrder = {
  orderId: string; planCode: string; planName: string; label: string; qty: number;
  currentExpiry: Date | null;
};

/**
 * Paid orders on a current plan that can still get a Learning Access
 * Extension, with the date their access ends today. Used by the dashboard and
 * re-checked by the server before any extension order is created.
 */
export async function extendableOrders(userId: string, onlyOrderId?: string): Promise<ExtendableOrder[]> {
  const orders = await prisma.order.findMany({
    where: { userId, status: "PAID", upgradedToId: null, extendsOrderId: null, ...(onlyOrderId ? { id: onlyOrderId } : {}) },
    include: { plan: true },
    orderBy: { createdAt: "desc" },
  });
  const out: ExtendableOrder[] = [];
  for (const o of orders) {
    if (!o.plan.gstInclusive || !extensionAvailable(o.plan.code)) continue;
    let currentExpiry: Date | null = null;
    if (o.plan.type === "PICK_N") {
      const c = await prisma.planCredit.findFirst({ where: { orderId: o.id, userId } });
      currentExpiry = c?.expiryAt ?? null;
    } else {
      for (const n of o.courseNums) {
        const latest = await prisma.entitlement.findFirst({
          where: { userId, courseNum: n, status: { in: ["ACTIVE", "EXPIRED"] } },
          orderBy: { expiryAt: "desc" },
        });
        if (latest && (!currentExpiry || latest.expiryAt > currentExpiry)) currentExpiry = latest.expiryAt;
      }
    }
    if (!currentExpiry) continue;
    const path = o.pathSlug ? CAREER_PATHS.find((p) => p.slug === o.pathSlug) : null;
    const label =
      o.plan.type === "SINGLE" ? singleOrderTitle(o.courseNums)
      : path ? `${path.name} Career Course`
      : o.plan.type === "PICK_N" ? `Pick Any ${o.plan.credits ?? 10}`
      : "All-Access";
    out.push({ orderId: o.id, planCode: o.plan.code, planName: o.plan.name, label, qty: o.plan.type === "SINGLE" ? Math.max(1, o.courseNums.length) : 1, currentExpiry });
  }
  return out;
}
