import "server-only";
import type { Plan } from "@prisma/client";
import { prisma } from "@/lib/db";
import { CAREER_PATHS, byNum } from "@/data/courses";

/**
 * "Complete your path" upgrade credit (PRD: Access, Certificate aur Bundle Pricing Logic).
 *
 * Rules:
 * - Within UPGRADE_DAYS of paying for an earlier order, the student can buy a
 *   bigger plan and pay only the difference.
 * - Career Course: the earlier order must be a single course that is in that path.
 * - All-Access: the earlier order can be a single course, a path or Pick-N.
 * - The new plan must be at least as long as the earlier one (so a 12-month
 *   single never turns a 6-month All-Access into ~₹0).
 * - One earlier order per upgrade, used once. Credit = what was paid for it
 *   (GST-inclusive, like v2 prices). Not combined with coupons.
 */
export const UPGRADE_DAYS = 30;
const MIN_PAYABLE = 1; // Razorpay needs at least ₹1

export type UpgradeQuote = {
  fromOrderId: string;
  credit: number;
  price: number; // GST-inclusive price after credit
  fromLabel: string;
  validTill: Date;
};

const SOURCES: Record<string, string[]> = { PATH: ["SINGLE"], ALL_ACCESS: ["SINGLE", "PATH", "PICK_N"] };

function orderLabel(o: { courseNums: number[]; pathSlug: string | null; plan: Plan }) {
  if (o.plan.type === "SINGLE") {
    if (o.courseNums.length > 1) return `${o.courseNums.length} courses`;
    return (o.courseNums[0] ? byNum(o.courseNums[0])?.title : undefined) ?? "Single course";
  }
  if (o.plan.type === "PATH") return CAREER_PATHS.find((p) => p.slug === o.pathSlug)?.name ?? "Career path";
  if (o.plan.type === "PICK_N") return `Pick Any ${o.plan.credits ?? ""}`.trim();
  return o.plan.name;
}

/** Best upgrade credit this user has for a target plan (null if none applies). */
export async function quoteUpgrade(userId: string, target: Plan, targetCourseNums: number[]): Promise<UpgradeQuote | null> {
  const types = SOURCES[target.type];
  if (!types) return null;
  const since = new Date(Date.now() - UPGRADE_DAYS * 86_400_000);

  const candidates = await prisma.order.findMany({
    where: {
      userId,
      status: "PAID",
      upgradedToId: null,
      extendsOrderId: null, // extension-only orders are not a plan to upgrade from
      fulfilledAt: { gte: since },
      plan: { type: { in: types as never }, durationMonths: { lte: target.durationMonths } },
    },
    include: { plan: true },
    orderBy: { total: "desc" },
  });

  const eligible = candidates.find((o) => target.type !== "PATH" || (o.courseNums.length > 0 && o.courseNums.every((n) => targetCourseNums.includes(n))));
  if (!eligible || !eligible.fulfilledAt) return null;

  const credit = Math.min(eligible.total, target.price - MIN_PAYABLE);
  if (credit <= 0) return null;
  return {
    fromOrderId: eligible.id,
    credit: Math.round(credit * 100) / 100,
    price: Math.round((target.price - credit) * 100) / 100,
    fromLabel: orderLabel(eligible),
    validTill: new Date(eligible.fulfilledAt.getTime() + UPGRADE_DAYS * 86_400_000),
  };
}

export type UpgradeOffer = { pathSlug: string; pathName: string; fromLabel: string; payable: number; validTill: Date };

/** Dashboard offers: for each recent single course, the Career Course(s) it belongs to. */
export async function pathUpgradeOffers(userId: string): Promise<UpgradeOffer[]> {
  const since = new Date(Date.now() - UPGRADE_DAYS * 86_400_000);
  const singles = await prisma.order.findMany({
    where: { userId, status: "PAID", upgradedToId: null, extendsOrderId: null, fulfilledAt: { gte: since }, plan: { type: "SINGLE" } },
    include: { plan: true },
    orderBy: { fulfilledAt: "desc" },
  });
  if (singles.length === 0) return [];
  const pathPlan = await prisma.plan.findUnique({ where: { code: "career_path" } });
  if (!pathPlan?.isActive) return [];

  const owned = new Set(
    (await prisma.entitlement.findMany({ where: { userId, status: "ACTIVE", expiryAt: { gt: new Date() } }, select: { courseNum: true } })).map((e) => e.courseNum),
  );
  const offers: UpgradeOffer[] = [];
  const seen = new Set<string>();
  for (const o of singles) {
    for (const p of CAREER_PATHS.filter((p) => p.courseNums.includes(o.courseNums[0]))) {
      if (seen.has(p.slug) || p.courseNums.every((n) => owned.has(n))) continue;
      const q = await quoteUpgrade(userId, pathPlan, p.courseNums);
      if (!q) continue;
      seen.add(p.slug);
      offers.push({ pathSlug: p.slug, pathName: p.name, fromLabel: q.fromLabel, payable: q.price, validTill: q.validTill });
    }
  }
  return offers.slice(0, 3);
}
