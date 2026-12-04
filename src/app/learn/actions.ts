"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { addDays, BOX_DAYS, canOpenLesson, courseAccess } from "@/lib/learn";

async function openLesson(lessonId: string) {
  const user = await requireUser();
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, include: { module: { include: { course: true } } } });
  if (!lesson) throw new Error("not_found");
  const { access } = await courseAccess(user, lesson.module.course.num);
  if (!canOpenLesson(access, lesson.isFreePreview)) throw new Error("no_access");
  return { user, lesson, slug: lesson.module.course.slug };
}

/**
 * Score a lesson's quick check (J step). Answers are checked on the server,
 * the score is saved, and every question joins the student's revision deck
 * (first review tomorrow; wrong answers stay in box 1).
 */
export async function recordCheck(lessonId: string, answers: number[]) {
  const { user, slug } = await openLesson(lessonId);
  const questions = await prisma.lessonQuestion.findMany({ where: { lessonId }, orderBy: { order: "asc" } });
  if (questions.length === 0) return { score: 100, correct: [] as number[] };

  const results = questions.map((q, i) => answers[i] === q.correct);
  const score = Math.round((results.filter(Boolean).length / questions.length) * 100);
  const now = new Date();

  await prisma.progress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    update: { checkScore: score, lastViewedAt: now },
    create: { userId: user.id, lessonId, checkScore: score, lastViewedAt: now },
  });
  for (const [i, q] of questions.entries()) {
    await prisma.revisionCard.upsert({
      where: { userId_questionId: { userId: user.id, questionId: q.id } },
      update: {},
      create: { userId: user.id, questionId: q.id, box: 1, dueAt: addDays(now, BOX_DAYS[0]), lastResult: results[i] },
    });
  }
  revalidatePath(`/learn/${slug}`);
  return { score, correct: questions.map((q) => q.correct) };
}

export async function completeLesson(lessonId: string) {
  const { user, slug } = await openLesson(lessonId);
  const now = new Date();
  await prisma.progress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    update: { completedAt: now, watchPercent: 100, lastViewedAt: now },
    create: { userId: user.id, lessonId, completedAt: now, watchPercent: 100, lastViewedAt: now },
  });
  revalidatePath(`/learn/${slug}`, "layout");
  revalidatePath("/dashboard");
}

export async function submitTask(fd: FormData) {
  const lessonId = String(fd.get("lessonId") ?? "");
  const { user, slug, lesson } = await openLesson(lessonId);
  const link = String(fd.get("link") ?? "").trim().slice(0, 500);
  const text = String(fd.get("text") ?? "").trim().slice(0, 5000);
  const back = `/learn/${slug}/${lessonId}`;
  if (!link && !text) redirect(`${back}?task=empty#task`);
  if (link && !/^https?:\/\/\S+$/i.test(link)) redirect(`${back}?task=link#task`);
  if (lesson.type !== "task") redirect(back);

  const now = new Date();
  await prisma.submission.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    update: { link: link || null, text: text || null, status: "submitted", feedback: null, reviewedAt: null },
    create: { userId: user.id, lessonId, link: link || null, text: text || null },
  });
  await prisma.progress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    update: { completedAt: now, watchPercent: 100, lastViewedAt: now },
    create: { userId: user.id, lessonId, completedAt: now, watchPercent: 100, lastViewedAt: now },
  });
  revalidatePath(`/learn/${slug}`, "layout");
  redirect(`${back}?task=sent#task`);
}
