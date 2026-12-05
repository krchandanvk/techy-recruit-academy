"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CATALOG_TAG } from "@/lib/availability";
import { redirect } from "next/navigation";
import { importCourseContent } from "@/lib/content-import";
import type { CourseStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES, MANAGER_ROLES } from "@/lib/auth";

const LESSON_TYPES = ["video", "text", "quiz", "task"];
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const int = (fd: FormData, k: string) => Number.parseInt(s(fd, k), 10);

async function done(courseNum: number) {
  revalidatePath(`/admin/courses/${courseNum}`);
  revalidatePath("/admin/courses");
  // publish/unpublish and lesson changes decide what the public site can sell
  revalidateTag(CATALOG_TAG);
  revalidatePath("/", "layout");
}

async function courseOfModule(moduleId: string) {
  return prisma.module.findUniqueOrThrow({ where: { id: moduleId }, include: { course: true } });
}

export async function setCourseStatus(fd: FormData) {
  const user = await requireRole(MANAGER_ROLES);
  const num = int(fd, "num");
  const status = s(fd, "status") as CourseStatus;
  if (!["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status)) return;
  const course = await prisma.course.update({ where: { num }, data: { status } });
  await prisma.auditLog.create({
    data: { adminId: user.id, action: "course.status", details: { num, status }, reason: s(fd, "reason") || `Set ${course.title} to ${status}` },
  });
  await done(num);
}

export async function addModule(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const num = int(fd, "num");
  const title = s(fd, "title").slice(0, 120);
  if (!title) return;
  const course = await prisma.course.findUniqueOrThrow({ where: { num }, include: { modules: true } });
  const order = course.modules.reduce((m, x) => Math.max(m, x.order), -1) + 1;
  await prisma.module.create({ data: { courseId: course.id, title, order } });
  await done(num);
}

export async function renameModule(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const mod = await courseOfModule(s(fd, "moduleId"));
  const title = s(fd, "title").slice(0, 120);
  if (title) await prisma.module.update({ where: { id: mod.id }, data: { title } });
  await done(mod.course.num);
}

export async function deleteModule(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const mod = await courseOfModule(s(fd, "moduleId"));
  const lessons = await prisma.lesson.count({ where: { moduleId: mod.id } });
  if (lessons === 0) await prisma.module.delete({ where: { id: mod.id } });
  await done(mod.course.num);
}

/** Swap a module or lesson with its neighbour (dir = up | down). */
export async function moveItem(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const kind = s(fd, "kind");
  const id = s(fd, "id");
  const dir = s(fd, "dir") === "up" ? -1 : 1;

  if (kind === "module") {
    const mod = await courseOfModule(id);
    const all = await prisma.module.findMany({ where: { courseId: mod.courseId }, orderBy: { order: "asc" } });
    const i = all.findIndex((m) => m.id === id);
    const j = i + dir;
    if (j < 0 || j >= all.length) return;
    await prisma.$transaction(all.map((m, k) => prisma.module.update({
      where: { id: m.id },
      data: { order: k === i ? j : k === j ? i : k },
    })));
    await done(mod.course.num);
  } else {
    const lesson = await prisma.lesson.findUniqueOrThrow({ where: { id }, include: { module: { include: { course: true } } } });
    const all = await prisma.lesson.findMany({ where: { moduleId: lesson.moduleId }, orderBy: { order: "asc" } });
    const i = all.findIndex((l) => l.id === id);
    const j = i + dir;
    if (j < 0 || j >= all.length) return;
    await prisma.$transaction(all.map((l, k) => prisma.lesson.update({
      where: { id: l.id },
      data: { order: k === i ? j : k === j ? i : k },
    })));
    await done(lesson.module.course.num);
  }
}

function lessonData(fd: FormData) {
  const type = LESSON_TYPES.includes(s(fd, "type")) ? s(fd, "type") : "text";
  const minutes = Number.parseFloat(s(fd, "minutes"));
  return {
    title: s(fd, "title").slice(0, 160),
    type,
    durationSec: Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes * 60) : null,
    isFreePreview: fd.get("isFreePreview") === "on",
  };
}

export async function addLesson(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const mod = await courseOfModule(s(fd, "moduleId"));
  const data = lessonData(fd);
  if (!data.title) return;
  const last = await prisma.lesson.findFirst({ where: { moduleId: mod.id }, orderBy: { order: "desc" } });
  await prisma.lesson.create({ data: { ...data, moduleId: mod.id, order: (last?.order ?? -1) + 1 } });
  await done(mod.course.num);
}

export async function updateLesson(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const id = s(fd, "lessonId");
  const lesson = await prisma.lesson.findUniqueOrThrow({ where: { id }, include: { module: { include: { course: true } } } });
  const data = lessonData(fd);
  if (data.title) await prisma.lesson.update({ where: { id }, data });
  await done(lesson.module.course.num);
}

export async function deleteLesson(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const id = s(fd, "lessonId");
  const lesson = await prisma.lesson.findUniqueOrThrow({ where: { id }, include: { module: { include: { course: true } } } });
  const used = (await prisma.progress.count({ where: { lessonId: id } })) + (await prisma.note.count({ where: { lessonId: id } }));
  // Lessons students have already started are kept, so their progress and notes stay intact.
  if (used === 0) await prisma.lesson.delete({ where: { id } });
  await done(lesson.module.course.num);
}

/** Load the course's lesson drafts from content/courses in the repo (managers only). */
export async function importContent(fd: FormData) {
  const user = await requireRole(MANAGER_ROLES);
  const num = int(fd, "num");
  let msg: string;
  try {
    const r = await importCourseContent(num);
    await prisma.auditLog.create({ data: { adminId: user.id, action: "course.import", details: { num, ...r }, reason: `Imported course ${num} content from repo` } });
    msg = `ok:${r.lessons} lessons (${r.created} naye, ${r.updated} update), ${r.questions} sawaal`;
  } catch (e) {
    msg = `err:${e instanceof Error ? e.message : "Import nahi hua"}`;
  }
  await done(num);
  revalidatePath("/learn", "layout");
  redirect(`/admin/courses/${num}?import=${encodeURIComponent(msg)}`);
}
