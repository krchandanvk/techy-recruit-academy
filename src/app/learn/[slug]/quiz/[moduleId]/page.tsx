import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { courseAccess, courseProgress, flatLessons, loadCourse } from "@/lib/learn";
import { PlayerShell } from "@/components/learn/PlayerShell";
import { QuickCheck } from "@/components/learn/QuickCheck";
import { Protect } from "@/components/learn/Protect";
import { T } from "@/components/T";

export const metadata: Metadata = { title: "Module quiz", robots: { index: false } };
export const dynamic = "force-dynamic"; // fresh random mix on every visit

const QUIZ_SIZE = 10;

export default async function ModuleQuiz({ params }: { params: Promise<{ slug: string; moduleId: string }> }) {
  const { slug, moduleId } = await params;
  const user = await requireUser(`/learn/${slug}/quiz/${moduleId}`);
  const course = await loadCourse(slug);
  if (!course) notFound();
  const mod = course.modules.find((m) => m.id === moduleId);
  if (!mod) notFound();
  const { access } = await courseAccess(user, course.num);
  if (access !== "full") redirect(`/learn/${slug}`);

  const [all, attempts, prog] = await Promise.all([
    prisma.lessonQuestion.findMany({ where: { lesson: { moduleId } } }),
    prisma.moduleQuizAttempt.findMany({ where: { userId: user.id, moduleId }, orderBy: { createdAt: "desc" }, take: 5 }),
    courseProgress(user.id, flatLessons(course).map((l) => l.id)),
  ]);
  // Interleaving (Teaching Method Playbook): mix questions from all lessons of the module.
  const picked = [...all].sort(() => Math.random() - 0.5).slice(0, QUIZ_SIZE);
  const questions = picked.map(({ correct: _c, lessonId: _l, order: _o, ...q }) => q);
  const best = attempts.length ? Math.max(...attempts.map((a) => a.scorePercent)) : null;

  return (
    <PlayerShell user={user} course={course} access={access} progress={prog.byLesson} percent={prog.percent}>
      <Protect />
      <div className="protected">
        <p className="text-xs font-semibold text-ink-3">{mod.title}</p>
        <h1 className="mt-1 font-display text-3xl font-bold"><T hi="Module quiz" en="Module quiz" /></h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-2">
          <T
            hi={`Is module ke saare lessons ke ${questions.length} mixed sawaal. Har baar naya mix aata hai. Certificate test unlock karne ke liye module quizzes ka average 60%+ chahiye; aapka best score gina jaata hai.`}
            en={`${questions.length} mixed questions from every lesson in this module, a new mix each time. To unlock the certificate test you need a 60%+ average across module quizzes; your best score counts.`}
          />
        </p>
        {best !== null && (
          <p className="mt-3 inline-flex rounded-xl bg-page px-3 py-2 text-sm">
            <T hi={`Best score: ${best}% · ${attempts.length} attempt`} en={`Best score: ${best}% · ${attempts.length} attempt(s)`} />
          </p>
        )}
        <div className="mt-6">
          {questions.length === 0 ? (
            <p className="card p-6 text-ink-2"><T hi="Is module mein abhi sawaal nahi hain." en="This module has no questions yet." /></p>
          ) : (
            <QuickCheck moduleId={moduleId} questions={questions} lastScore={null} title={{ hi: "Sawaal", en: "Questions" }} />
          )}
        </div>
        <Link href={`/learn/${slug}`} className="mt-6 inline-block text-sm font-semibold text-coral-text">← <T hi="Course pe wapas" en="Back to course" /></Link>
      </div>
    </PlayerShell>
  );
}
