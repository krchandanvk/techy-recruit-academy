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

/** Module quiz: mixed questions from the module's lessons; score feeds the final-test unlock (avg 60%+). */
export async function submitModuleQuiz(moduleId: string, questionIds: string[], answers: number[]) {
  const user = await requireUser();
  const mod = await prisma.module.findUnique({ where: { id: moduleId }, include: { course: true } });
  if (!mod) throw new Error("not_found");
  const { access } = await courseAccess(user, mod.course.num);
  if (access !== "full") throw new Error("no_access");

  const ids = questionIds.slice(0, 20);
  const qs = await prisma.lessonQuestion.findMany({ where: { id: { in: ids }, lesson: { moduleId } } });
  const byId = new Map(qs.map((q) => [q.id, q]));
  if (byId.size !== ids.length || ids.length === 0) throw new Error("bad_questions");

  const correct = ids.map((id) => byId.get(id)!.correct);
  const right = correct.filter((c, i) => answers[i] === c).length;
  const score = Math.round((right / ids.length) * 100);
  await prisma.moduleQuizAttempt.create({ data: { userId: user.id, moduleId, questionIds: ids, answers: ids.map((_, i) => answers[i] ?? -1), scorePercent: score } });
  revalidatePath(`/learn/${mod.course.slug}`, "layout");
  return { score, correct };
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

/** My Notes: one note per student per lesson; saving empty text deletes it. */
export async function saveNote(lessonId: string, content: string) {
  const { user } = await openLesson(lessonId);
  const text = content.slice(0, 10_000);
  const existing = await prisma.note.findFirst({ where: { userId: user.id, lessonId } });
  if (!text.trim()) {
    if (existing) await prisma.note.delete({ where: { id: existing.id } });
    return { ok: true };
  }
  if (existing) await prisma.note.update({ where: { id: existing.id }, data: { content: text } });
  else await prisma.note.create({ data: { userId: user.id, lessonId, content: text } });
  return { ok: true };
}

/**
 * Revision card review (O step, Leitner): right -> next box (1, 3, 7, 21, 60
 * days); wrong -> back to box 1 (tomorrow).
 */
export async function reviewCard(questionId: string, answer: number) {
  const user = await requireUser();
  const card = await prisma.revisionCard.findUnique({
    where: { userId_questionId: { userId: user.id, questionId } },
    include: { question: { include: { lesson: { select: { module: { select: { course: { select: { num: true } } } } } } } } },
  });
  if (!card) throw new Error("not_found");
  // Revision follows course access: expired or revoked courses stay locked here too.
  const { access } = await courseAccess(user, card.question.lesson.module.course.num);
  if (access !== "full") throw new Error("no_access");
  const right = answer === card.question.correct;
  const box = right ? Math.min(card.box + 1, BOX_DAYS.length) : 1;
  await prisma.revisionCard.update({
    where: { userId_questionId: { userId: user.id, questionId } },
    data: { box, dueAt: addDays(new Date(), BOX_DAYS[box - 1]), lastResult: right },
  });
  return { right, correct: card.question.correct, box, nextInDays: BOX_DAYS[box - 1] };
}
