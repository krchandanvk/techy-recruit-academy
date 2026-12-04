"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES } from "@/lib/auth";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").replace(/\r\n/g, "\n");
const t = (fd: FormData, k: string) => s(fd, k).trim();
const MAX_BODY = 60_000; // ~10k words: one lesson should be far shorter

async function lessonPath(lessonId: string) {
  const l = await prisma.lesson.findUniqueOrThrow({ where: { id: lessonId }, include: { module: { include: { course: true } } } });
  return { lesson: l, path: `/admin/courses/${l.module.course.num}/lessons/${l.id}`, slug: l.module.course.slug };
}

function refresh(path: string, slug: string) {
  revalidatePath(path);
  revalidatePath(`/learn/${slug}`, "layout");
}

export async function saveContent(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const { lesson, path, slug } = await lessonPath(t(fd, "lessonId"));
  const field = (k: string) => {
    const v = s(fd, k).slice(0, MAX_BODY);
    return v.trim() ? v : null;
  };
  await prisma.lesson.update({
    where: { id: lesson.id },
    data: { bodyHi: field("bodyHi"), bodyEn: field("bodyEn"), cheatHi: field("cheatHi"), cheatEn: field("cheatEn") },
  });
  refresh(path, slug);
  redirect(`${path}?saved=content`);
}

/** Options are one per line; the correct one starts with "*". */
function parseOptions(raw: string) {
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  const correct = lines.findIndex((l) => l.startsWith("*"));
  return { options: lines.map((l) => l.replace(/^\*\s*/, "")), correct };
}

export async function saveQuestion(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const { lesson, path, slug } = await lessonPath(t(fd, "lessonId"));
  const hi = parseOptions(s(fd, "optionsHi"));
  const en = parseOptions(s(fd, "optionsEn"));
  const textHi = t(fd, "textHi");
  if (!textHi || hi.options.length < 2 || hi.correct < 0) redirect(`${path}?error=question`);
  if (en.options.length > 0 && (en.options.length !== hi.options.length || en.correct !== hi.correct)) redirect(`${path}?error=options_en`);

  const data = {
    textHi,
    textEn: t(fd, "textEn") || null,
    optionsHi: hi.options,
    optionsEn: en.options,
    correct: hi.correct,
    explainHi: t(fd, "explainHi") || null,
    explainEn: t(fd, "explainEn") || null,
  };
  const qid = t(fd, "questionId");
  if (qid) {
    await prisma.lessonQuestion.update({ where: { id: qid, lessonId: lesson.id }, data });
  } else {
    const last = await prisma.lessonQuestion.findFirst({ where: { lessonId: lesson.id }, orderBy: { order: "desc" } });
    await prisma.lessonQuestion.create({ data: { ...data, lessonId: lesson.id, order: (last?.order ?? -1) + 1 } });
  }
  refresh(path, slug);
  redirect(`${path}?saved=question#questions`);
}

export async function deleteQuestion(fd: FormData) {
  await requireRole(STAFF_ROLES);
  const { lesson, path, slug } = await lessonPath(t(fd, "lessonId"));
  await prisma.lessonQuestion.delete({ where: { id: t(fd, "questionId"), lessonId: lesson.id } });
  refresh(path, slug);
  redirect(`${path}#questions`);
}
