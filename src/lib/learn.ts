import "server-only";
import { prisma } from "@/lib/db";
import { isStaff } from "@/lib/auth";
import type { User } from "@prisma/client";

/** Leitner boxes (O step): days until the next review after a correct answer. */
export const BOX_DAYS = [1, 3, 7, 21, 60] as const;
export const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

export type Access = "full" | "preview" | "expired" | "none";

/** What this user may open in a course: staff see everything; students need an active entitlement. */
export async function courseAccess(user: User, courseNum: number): Promise<{ access: Access; expiryAt: Date | null }> {
  if (isStaff(user)) return { access: "full", expiryAt: null };
  const now = new Date();
  const ents = await prisma.entitlement.findMany({ where: { userId: user.id, courseNum }, orderBy: { expiryAt: "desc" } });
  // Open only between start and expiry: a renewal stacked after the current
  // access must not unlock early (e.g. if the current access is revoked).
  const active = ents.find((e) => e.status === "ACTIVE" && e.startAt <= now && e.expiryAt > now);
  if (active) return { access: "full", expiryAt: active.expiryAt };
  return { access: ents.length > 0 ? "expired" : "preview", expiryAt: ents[0]?.expiryAt ?? null };
}

export const canOpenLesson = (access: Access, isFreePreview: boolean) => access === "full" || isFreePreview;

/** Course with its modules and lessons in order, for the player. */
export async function loadCourse(slug: string) {
  return prisma.course.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          lessons: {
            orderBy: { order: "asc" },
            select: { id: true, title: true, type: true, isFreePreview: true, durationSec: true, bodyHi: true, _count: { select: { questions: true } } },
          },
        },
      },
    },
  });
}

export type LoadedCourse = NonNullable<Awaited<ReturnType<typeof loadCourse>>>;

/** Lesson ids in reading order. */
export const flatLessons = (course: LoadedCourse) => course.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title })));

export async function courseProgress(userId: string, lessonIds: string[]) {
  const rows = lessonIds.length
    ? await prisma.progress.findMany({ where: { userId, lessonId: { in: lessonIds } } })
    : [];
  const byLesson = new Map(rows.map((r) => [r.lessonId, r]));
  const done = rows.filter((r) => r.completedAt).length;
  const lastViewed = rows.filter((r) => r.lastViewedAt).sort((a, b) => b.lastViewedAt!.getTime() - a.lastViewedAt!.getTime())[0];
  return { byLesson, done, total: lessonIds.length, percent: lessonIds.length ? Math.round((done / lessonIds.length) * 100) : 0, lastViewedId: lastViewed?.lessonId ?? null };
}

export type MyCourse = { slug: string; title: string; done: number; total: number };

/**
 * The courses a learner can open right now, with lesson progress, for the Study Tools course list.
 * Staff see every ready course; learners see their active (not expired) courses that have lessons.
 */
export async function myCourses(user: User): Promise<MyCourse[]> {
  const now = new Date();
  const staff = isStaff(user);
  const nums = staff
    ? undefined
    : [...new Set((await prisma.entitlement.findMany({
        where: { userId: user.id, status: "ACTIVE", startAt: { lte: now }, expiryAt: { gt: now } },
        select: { courseNum: true },
      })).map((e) => e.courseNum))];
  if (nums && nums.length === 0) return [];
  const courses = await prisma.course.findMany({
    where: {
      ...(nums ? { num: { in: nums } } : { status: "PUBLISHED" }),
      modules: { some: { lessons: { some: {} } } },
    },
    orderBy: { num: "asc" },
    select: { num: true, slug: true, title: true, modules: { select: { lessons: { select: { id: true } } } } },
  });
  const lessonIds = courses.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => l.id)));
  const done = new Set((await prisma.progress.findMany({
    where: { userId: user.id, lessonId: { in: lessonIds }, completedAt: { not: null } },
    select: { lessonId: true },
  })).map((p) => p.lessonId));
  return courses.map((c) => {
    const ids = c.modules.flatMap((m) => m.lessons.map((l) => l.id));
    return { slug: c.slug, title: c.title, total: ids.length, done: ids.filter((id) => done.has(id)).length };
  });
}
