import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { CAREER_PATHS } from "@/data/courses";

/**
 * Which courses can be sold right now: Published in admin AND at least one lesson.
 * Everything else shows "Jald aa raha hai" with a waitlist, and checkout refuses it.
 * Cached for 5 minutes; admin publish/unpublish clears the cache (tag "catalog").
 */
export const CATALOG_TAG = "catalog";

/** Pick Any 10 and All-Access open only when at least this many courses are ready. */
export const BUNDLE_MIN_READY = 10;

export const getReadyNums = unstable_cache(
  async (): Promise<number[]> => {
    const rows = await prisma.course.findMany({
      where: { status: "PUBLISHED", modules: { some: { lessons: { some: {} } } } },
      select: { num: true },
      orderBy: { num: "asc" },
    });
    return rows.map((r) => r.num);
  },
  ["ready-course-nums"],
  { revalidate: 300, tags: [CATALOG_TAG] },
);

export type Availability = {
  ready: number[];
  bundlesOpen: boolean; // Pick Any 10 + All-Access
  pathsOpen: string[]; // Career Course slugs whose every course is ready
};

export async function getAvailability(): Promise<Availability> {
  const ready = await getReadyNums();
  const set = new Set(ready);
  return {
    ready,
    bundlesOpen: ready.length >= BUNDLE_MIN_READY,
    pathsOpen: CAREER_PATHS.filter((p) => p.courseNums.every((n) => set.has(n))).map((p) => p.slug),
  };
}

/** Server-side check before an order is created. */
export async function purchaseAllowed(planType: string, courseNums: number[], pathSlug: string | null) {
  const a = await getAvailability();
  if (planType === "SINGLE") return courseNums.length > 0 && courseNums.every((n) => a.ready.includes(n));
  if (planType === "PATH") return !!pathSlug && a.pathsOpen.includes(pathSlug);
  if (planType === "PICK_N" || planType === "ALL_ACCESS") return a.bundlesOpen;
  return false;
}
