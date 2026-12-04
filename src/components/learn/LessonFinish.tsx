"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { T } from "@/components/T";
import { completeLesson } from "@/app/learn/actions";
import { QuickCheck, type CheckQuestion } from "./QuickCheck";

// End of a reading lesson: quick check (if any), then "done" which moves on.
// A lesson counts as complete only after its quick check was attempted.
export function LessonFinish({
  lessonId, questions, lastScore, completed, nextHref, courseHref,
}: {
  lessonId: string; questions: CheckQuestion[]; lastScore: number | null; completed: boolean; nextHref: string | null; courseHref: string;
}) {
  const [checked, setChecked] = useState(lastScore !== null || questions.length === 0);
  const [done, setDone] = useState(completed);
  const [pending, start] = useTransition();
  const [err, setErr] = useState(false);
  const router = useRouter();

  const finish = () =>
    start(async () => {
      setErr(false);
      try {
        await completeLesson(lessonId);
        setDone(true);
        router.push(nextHref ?? courseHref);
      } catch {
        setErr(true);
      }
    });

  return (
    <>
      {questions.length > 0 && <QuickCheck lessonId={lessonId} questions={questions} lastScore={lastScore} onDone={() => setChecked(true)} />}

      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
        {done ? (
          <>
            <span className="inline-flex min-h-11 items-center rounded-xl bg-[#DCFCE7] px-4 text-sm font-bold text-[#166534]">✓ <T hi="Lesson poora" en="Lesson complete" /></span>
            <Link href={nextHref ?? courseHref} className="inline-flex min-h-11 items-center rounded-xl bg-navy px-5 text-sm font-bold text-white no-underline">
              {nextHref ? <T hi="Agla lesson" en="Next lesson" /> : <T hi="Course pe wapas" en="Back to course" />}
            </Link>
          </>
        ) : (
          <>
            <button type="button" onClick={finish} disabled={!checked || pending}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-coral-dark px-6 font-bold text-white disabled:opacity-50">
              {pending && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />}
              {nextHref ? <T hi="Lesson poora hua, aage chalo" en="Mark complete and continue" /> : <T hi="Lesson poora hua" en="Mark complete" />}
            </button>
            {!checked && <p className="text-sm text-ink-3"><T hi="Pehle upar ke check sawaal karo." en="Do the check questions above first." /></p>}
          </>
        )}
        {err && <p role="alert" className="w-full text-sm text-coral-text"><T hi="Save nahi hua. Dobara try karo." en="Could not save. Please try again." /></p>}
      </div>
    </>
  );
}
