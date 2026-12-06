import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { canOpenLesson, courseAccess, courseProgress, flatLessons, loadCourse, myCourses } from "@/lib/learn";
import { renderLesson, readingMinutes, STEPS, type Section } from "@/lib/markdown";
import { PlayerShell } from "@/components/learn/PlayerShell";
import { LessonFinish } from "@/components/learn/LessonFinish";
import { Protect } from "@/components/learn/Protect";
import { StudyTools } from "@/components/learn/StudyTools";
import { ScrollTo } from "@/components/learn/ScrollTo";
import { VisualFx } from "@/components/learn/VisualFx";
import { SubmitButton } from "@/components/SubmitButton";
import { T } from "@/components/T";
import { submitTask } from "../../actions";

export const metadata: Metadata = { title: "Lesson", robots: { index: false } };

function StepsRail({ sections, lang }: { sections: Section[]; lang: "hi" | "en" }) {
  if (sections.length < 2) return null;
  return (
    <nav aria-label="Lesson steps" className="card p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-ink-3">{lang === "hi" ? "Is lesson mein" : "In this lesson"}</p>
      <ol className="mt-2 space-y-1">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="flex items-start gap-2 rounded-lg px-1 py-1.5 text-sm text-navy no-underline hover:bg-page">
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${s.step && "JHO".includes(s.step) ? "bg-coral-dark" : "bg-navy"}`}>
                {s.step ?? "•"}
              </span>
              <span className="min-w-0">
                {s.title}
                {s.step && <span className="block text-xs text-ink-3">{STEPS[s.step][lang]}</span>}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

const TASK_MSG: Record<string, { hi: string; en: string; ok?: boolean }> = {
  sent: { hi: "Submit ho gaya! Team review karke feedback degi.", en: "Submitted! The team will review it and leave feedback.", ok: true },
  empty: { hi: "Link ya jawab, kam se kam ek likho.", en: "Add a link or an answer." },
  link: { hi: "Link https:// se shuru hona chahiye.", en: "The link must start with https://." },
};

export default async function LessonPage({
  params, searchParams,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
  searchParams: Promise<{ task?: string }>;
}) {
  const { slug, lessonId } = await params;
  const { task } = await searchParams;
  const user = await requireUser(`/learn/${slug}/${lessonId}`);
  const course = await loadCourse(slug);
  if (!course) notFound();
  const lessons = flatLessons(course);
  const idx = lessons.findIndex((l) => l.id === lessonId);
  if (idx < 0) notFound();

  const { access } = await courseAccess(user, course.num);
  if (!canOpenLesson(access, lessons[idx].isFreePreview)) redirect(`/learn/${slug}`);

  const lesson = await prisma.lesson.findUniqueOrThrow({
    where: { id: lessonId },
    include: { questions: { orderBy: { order: "asc" } } },
  });
  const now = new Date();
  await prisma.progress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    update: { lastViewedAt: now },
    create: { userId: user.id, lessonId, lastViewedAt: now },
  });
  const [prog, submission, note] = await Promise.all([
    courseProgress(user.id, lessons.map((l) => l.id)),
    lesson.type === "task" ? prisma.submission.findUnique({ where: { userId_lessonId: { userId: user.id, lessonId } } }) : null,
    prisma.note.findFirst({ where: { userId: user.id, lessonId } }),
  ]);
  const mine = prog.byLesson.get(lessonId);

  const hi = renderLesson(lesson.bodyHi);
  const en = lesson.bodyEn ? renderLesson(lesson.bodyEn) : null;
  const cheatHi = renderLesson(lesson.cheatHi);
  const cheatEn = lesson.cheatEn ? renderLesson(lesson.cheatEn) : null;

  const nextOpen = lessons.slice(idx + 1).find((l) => canOpenLesson(access, l.isFreePreview));
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const questions = lesson.questions.map(({ correct: _c, lessonId: _l, order: _o, ...q }) => q);

  return (
    <PlayerShell user={user} course={course} access={access} progress={prog.byLesson} activeLessonId={lessonId} percent={prog.percent}>
      <Protect />
      <VisualFx />
      {task && <ScrollTo id="task" />}
      <div className="grid gap-6 xl:grid-cols-[1fr_15rem]">
        <article className="protected min-w-0">
          <p className="text-xs font-semibold text-ink-3">
            {lessons[idx].moduleTitle} · <T hi={`Lesson ${idx + 1} / ${lessons.length}`} en={`Lesson ${idx + 1} of ${lessons.length}`} /> · ~{readingMinutes(lesson.bodyHi)} min
            {lesson.isFreePreview && access !== "full" && <> · <span className="text-coral-text">Free preview</span></>}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">{lesson.title}</h1>

          {!lesson.bodyHi ? (
            <p className="card mt-6 p-6 text-ink-2"><T hi="Is lesson ka content jald aa raha hai." en="This lesson's content is coming soon." /></p>
          ) : (
            <div className="card mt-4 px-4 py-5 sm:mt-6 sm:p-8">
              <div className="t-hi"><div className="lesson-body" dangerouslySetInnerHTML={{ __html: hi.html }} /></div>
              <div className="t-en">
                {!en && <p className="mb-4 rounded-lg bg-[#FEF3C7] px-3 py-2 text-sm text-[#92400E]">English version coming soon. Showing the Hinglish lesson.</p>}
                <div className="lesson-body" dangerouslySetInnerHTML={{ __html: (en ?? hi).html }} />
              </div>
            </div>
          )}

          {cheatHi.html && (
            <details className="card mt-6 p-5">
              <summary className="cursor-pointer font-display text-lg font-bold">📄 <T hi="Cheat sheet (1 page summary)" en="Cheat sheet (1-page summary)" /></summary>
              <div className="mt-4 t-hi"><div className="lesson-body" dangerouslySetInnerHTML={{ __html: cheatHi.html }} /></div>
              <div className="mt-4 t-en"><div className="lesson-body" dangerouslySetInnerHTML={{ __html: (cheatEn ?? cheatHi).html }} /></div>
            </details>
          )}

          {lesson.type === "task" ? (
            <section id="task" className="card mt-8 p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold"><T hi="Apna kaam submit karo" en="Submit your work" /></h2>
              <p className="mt-1 text-sm text-ink-2"><T hi="Google Drive / GitHub / Sheet ka link do (sharing 'anyone with link' pe), ya jawab neeche likho." en="Share a Google Drive / GitHub / Sheet link (set to 'anyone with the link'), or write your answer below." /></p>
              {task && TASK_MSG[task] && (
                <p role={TASK_MSG[task].ok ? "status" : "alert"} className={`mt-3 rounded-xl px-4 py-3 text-sm ${TASK_MSG[task].ok ? "bg-[#DCFCE7] text-[#166534]" : "bg-coral-tint text-coral-text"}`}><T {...TASK_MSG[task]} /></p>
              )}
              {submission && (
                <div className="mt-3 rounded-xl bg-page px-4 py-3 text-sm">
                  <p className="font-semibold">
                    {submission.status === "approved" ? <T hi="✓ Approved" en="✓ Approved" /> : submission.status === "redo" ? <T hi="Dobara karna hai" en="Needs another try" /> : <T hi="Review ka intezaar" en="Waiting for review" />}
                  </p>
                  {submission.feedback && <p className="mt-1 text-ink-2">{submission.feedback}</p>}
                </div>
              )}
              <form action={submitTask} className="mt-4 space-y-3">
                <input type="hidden" name="lessonId" value={lessonId} />
                <label className="block text-sm font-semibold"><T hi="Link" en="Link" />
                  <input name="link" type="url" defaultValue={submission?.link ?? ""} placeholder="https://" className="mt-1 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-4 outline-none focus:border-navy" />
                </label>
                <label className="block text-sm font-semibold"><T hi="Ya jawab yahan likho" en="Or write your answer here" />
                  <textarea name="text" rows={5} defaultValue={submission?.text ?? ""} className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-3 outline-none focus:border-navy" />
                </label>
                <SubmitButton className="min-h-11 rounded-xl bg-coral-dark px-5 text-sm font-bold text-white">
                  {submission ? <T hi="Dobara submit karo" en="Resubmit" /> : <T hi="Submit karo" en="Submit" />}
                </SubmitButton>
              </form>
              {nextOpen && mine?.completedAt && (
                <Link href={`/learn/${slug}/${nextOpen.id}`} className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-navy px-5 text-sm font-bold text-white no-underline"><T hi="Agla lesson" en="Next lesson" /></Link>
              )}
            </section>
          ) : lesson.bodyHi ? (
            <LessonFinish
              lessonId={lessonId}
              questions={questions}
              lastScore={mine?.checkScore ?? null}
              completed={!!mine?.completedAt}
              nextHref={nextOpen ? `/learn/${slug}/${nextOpen.id}` : null}
              courseHref={`/learn/${slug}`}
            />
          ) : null}

          <div className="mt-6 flex justify-between text-sm">
            {prev && canOpenLesson(access, prev.isFreePreview) ? <Link href={`/learn/${slug}/${prev.id}`} className="inline-flex min-h-11 max-w-full items-center rounded-xl px-1 font-semibold text-coral-text"><span className="truncate">← {prev.title}</span></Link> : <span />}
          </div>
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-20 space-y-4">
            <div className="t-hi"><StepsRail sections={hi.sections} lang="hi" /></div>
            <div className="t-en"><StepsRail sections={(en ?? hi).sections} lang="en" /></div>
          </div>
        </aside>
      </div>
      <p className="print-blocked p-10 text-center">Printing is disabled for course content.</p>
      <StudyTools lessonId={lessonId} initialNote={note?.content ?? ""} courses={await myCourses(user)} currentSlug={slug} />
    </PlayerShell>
  );
}
