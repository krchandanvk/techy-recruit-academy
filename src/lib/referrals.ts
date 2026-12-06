import "server-only";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { COURSES, CAREER_PATHS } from "@/data/courses";

/**
 * Invite-a-friend. Every learner gets a personal code. A friend who opens an
 * ?invite=CODE link (or types the code at checkout) and completes their FIRST
 * paid order earns the inviter one reward. The inviter chooses:
 *   - 10% off their own next purchase, or
 *   - +1 month on one of their plans (current or expired).
 * Separate from the cash affiliate program (lib/affiliates).
 */
export const REFERRAL = {
  discountPct: 10,
  extendMonths: 1,
  cookie: "tra_invite",
  cookieDays: 30,
} as const;

function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

const normalise = (c: string) => c.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);

/** The user's invite code, created on first use (e.g. "PRIYA" + 4 digits). */
export async function ensureRefCode(user: { id: string; name: string; refCode?: string | null }) {
  if (user.refCode) return user.refCode;
  const existing = await prisma.user.findUnique({ where: { id: user.id }, select: { refCode: true } });
  if (existing?.refCode) return existing.refCode;
  const base = user.name.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 6) || "FRIEND";
  for (let i = 0; i < 8; i++) {
    const code = `${base}${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      await prisma.user.updateMany({ where: { id: user.id, refCode: null }, data: { refCode: code } });
    } catch {
      // code already taken by someone else: try another
    }
    const again = await prisma.user.findUnique({ where: { id: user.id }, select: { refCode: true } });
    if (again?.refCode) return again.refCode;
  }
  throw new Error("REF_CODE_FAILED");
}

/** The inviter's user id for a code, if it is valid and not the buyer's own. */
export async function validInviter(raw: string | undefined | null, buyerId?: string) {
  const code = raw ? normalise(raw) : "";
  if (code.length < 4) return null;
  const u = await prisma.user.findUnique({ where: { refCode: code }, select: { id: true } });
  if (!u || u.id === buyerId) return null;
  return u.id;
}

/** The oldest unspent 10%-off reward, if any. */
export function availableDiscount(userId: string) {
  return prisma.referralReward.findFirst({ where: { referrerId: userId, status: "DISCOUNT" }, orderBy: { createdAt: "asc" } });
}

export const rewardDiscountOn = (price: number) => Math.round((price * REFERRAL.discountPct) / 100);

/**
 * Inside order fulfilment: earn a reward for the inviter on the friend's first
 * paid order, and mark a 10%-off reward used by this order as spent.
 * Returns the inviter's id when a new reward was created (for the email).
 */
export async function settleReferral(
  tx: Prisma.TransactionClient,
  order: { id: string; userId: string; referrerId: string | null; rewardId: string | null },
): Promise<string | null> {
  if (order.rewardId) {
    await tx.referralReward.updateMany({
      where: { id: order.rewardId, referrerId: order.userId, status: "DISCOUNT" },
      data: { status: "USED", usedOrderId: order.id, usedAt: new Date() },
    });
  }
  if (!order.referrerId || order.referrerId === order.userId) return null;
  const earlier = await tx.order.count({ where: { userId: order.userId, status: "PAID", id: { not: order.id } } });
  if (earlier > 0) return null; // only a friend's first purchase counts
  const r = await tx.referralReward.upsert({
    where: { orderId: order.id },
    update: {},
    create: { referrerId: order.referrerId, friendId: order.userId, orderId: order.id },
  });
  return r.referrerId;
}

export type ExtendablePlan = { orderId: string; label: string; expiry: Date | null; active: boolean };

function orderLabel(o: { courseNums: number[]; pathSlug: string | null; plan: { type: string; name: string } }) {
  if (o.pathSlug) return `${CAREER_PATHS.find((p) => p.slug === o.pathSlug)?.name ?? o.pathSlug} (Career Course)`;
  if (o.plan.type === "SINGLE") {
    const t = o.courseNums.map((n) => COURSES.find((c) => c.num === n)?.title ?? `Course ${n}`);
    return t.length > 2 ? `${t.slice(0, 2).join(", ")} +${t.length - 2}` : t.join(", ");
  }
  return o.plan.name;
}

/** The user's paid plans that a +1 month reward can go on (current or expired). */
export async function extendablePlans(userId: string): Promise<ExtendablePlan[]> {
  const orders = await prisma.order.findMany({
    where: { userId, status: "PAID", upgradedToId: null },
    include: { plan: true },
    orderBy: { createdAt: "desc" },
  });
  const now = new Date();
  const out: ExtendablePlan[] = [];
  for (const o of orders) {
    const ents = await prisma.entitlement.findMany({ where: { userId, orderId: o.id, status: { in: ["ACTIVE", "EXPIRED"] } } });
    const credit = await prisma.planCredit.findFirst({ where: { orderId: o.id } });
    const dates = [...ents.map((e) => e.expiryAt), ...(credit ? [credit.expiryAt] : [])];
    if (!dates.length) continue;
    const expiry = new Date(Math.max(...dates.map((d) => d.getTime())));
    out.push({ orderId: o.id, label: orderLabel(o), expiry, active: expiry > now });
  }
  return out;
}

/**
 * Add +1 month to a plan: its unused course credits, and every course it
 * opened. Each course's latest access is extended from today if it has
 * already expired, so an expired plan opens again for a month.
 */
async function extendPlan(tx: Prisma.TransactionClient, userId: string, orderId: string) {
  const now = new Date();
  const order = await tx.order.findFirst({ where: { id: orderId, userId, status: "PAID" } });
  if (!order) return false;
  const credit = await tx.planCredit.findFirst({ where: { orderId, userId } });
  if (credit) {
    const from = credit.expiryAt > now ? credit.expiryAt : now;
    await tx.planCredit.update({ where: { id: credit.id }, data: { expiryAt: addMonths(from, REFERRAL.extendMonths) } });
  }
  const ents = await tx.entitlement.findMany({ where: { userId, orderId, status: { in: ["ACTIVE", "EXPIRED"] } } });
  const nums = [...new Set(ents.map((e) => e.courseNum))];
  for (const courseNum of nums) {
    const latest = await tx.entitlement.findFirst({
      where: { userId, courseNum, status: { in: ["ACTIVE", "EXPIRED"] } },
      orderBy: { expiryAt: "desc" },
    });
    if (!latest) continue;
    const from = latest.expiryAt > now ? latest.expiryAt : now;
    await tx.entitlement.update({ where: { id: latest.id }, data: { expiryAt: addMonths(from, REFERRAL.extendMonths), status: "ACTIVE" } });
  }
  return !!credit || nums.length > 0;
}

/** The inviter picks a reward. Returns an error code, or null on success. */
export async function chooseReward(userId: string, rewardId: string, choice: "discount" | "extend", orderId?: string) {
  return prisma.$transaction(async (tx) => {
    const r = await tx.referralReward.findFirst({ where: { id: rewardId, referrerId: userId, status: "PENDING" } });
    if (!r) return "not_found";
    if (choice === "discount") {
      await tx.referralReward.update({ where: { id: r.id }, data: { status: "DISCOUNT", chosenAt: new Date() } });
      return null;
    }
    if (!orderId || !(await extendPlan(tx, userId, orderId))) return "no_plan";
    await tx.referralReward.update({ where: { id: r.id }, data: { status: "EXTENDED", extendedOrderId: orderId, chosenAt: new Date(), usedAt: new Date() } });
    return null;
  });
}
