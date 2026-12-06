import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { courseAccess, courseProgress, flatLessons, loadCourse } from "@/lib/learn";
import { readingMinutes } from "@/lib/markdown";
import { fmtDate } from "@/lib/dates";
import { PlayerShell } from "@/components/learn/PlayerShell";
import { T } from "@/components/T";
import { CourseBrochure } from "@/components/CourseBrochure";
import { COURSES } from "@/data/courses";

export const metadata: Metadata = { title: "Course", robots: { index: false } };

export default async function CourseHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requireUser(`/learn/${slug}`);
  const course = await loadCourse(slug);
  if (!course) notFound();
  const { access, expiryAt } = await courseAccess(user, course.num);
  const lessons = flatLessons(course);
  const prog = await courseProgress(user.id, lessons.map((l) => l.id));

  const open = (l: (typeof lessons)[number]) => access === "full" || l.isFreePreview;
  const nextUp = lessons.find((l) => open(l) && !prog.byLesson.get(l.id)?.completedAt);
  const resume = prog.lastViewedId ? lessons.find((l) => l.id === prog.lastViewedId && !prog.byLesson.get(l.id)?.completedAt) : undefined;
  const target = resume ?? nextUp;
  const info = COURSES.find((c) => c.num === course.num);
  const totalMin = lessons.reduce((n, l) => n + (l.durationSec ? Math.round(l.durationSec / 60) : readingMinutes(l.bodyHi)), 0);

  return (
    <PlayerShell user={user} course={course} access={access} progress={prog.byLesson} percent={prog.percent}>
      <section className="card p-6">
        <h1 className="font-display text-2xl font-bold sm:text-3xl">{course.title}</h1>
        <p className="mt-1 text-sm text-ink-3">
          {course.modules.length} modules · {lessons.length} lessons{totalMin ? ` · ~${totalMin} min` : ""}
          {access === "full" && expiryAt && <> · <T hi={`Access ${fmtDate(expiryAt)} tak`} en={`Access until ${fmtDate(expiryAt)}`} /></>}
        </p>

        {access === "full" && (
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex-1">
              <div className="h-3 overflow-hidden rounded-full bg-page"><div className="h-full bg-coral-dark" style={{ width: `${prog.percent}%` }} /></div>
              <p className="mt-1 text-sm text-ink-2"><T hi={`${prog.done} / ${prog.total} lessons poore`} en={`${prog.done} of ${prog.total} lessons done`} /></p>
            </div>
            {target ? (
              <Link href={`/learn/${course.slug}/${target.id}`} className="inline-flex min-h-12 items-center rounded-2xl bg-coral-dark px-6 font-bold text-white no-underline">
                {prog.done === 0 && !resume ? <T hi="Shuru karo" en="Start" /> : <T hi="Wahin se continue karo" en="Continue" />}
              </Link>
            ) : lessons.length > 0 ? (
              <span className="inline-flex min-h-12 items-center rounded-2xl bg-[#DCFCE7] px-5 font-bold text-[#166534]">✓ <T hi="Saare lessons poore!" en="All lessons done!" /></span>
            ) : null}
          </div>
        )}

        {access === "expired" && (
          <div className="mt-5 rounded-2xl bg-coral-tint p-4">
            <p className="font-semibold text-coral-text"><T hi="Is course ka access khatam ho gaya hai." en="Your access to this course has ended." /></p>
            <p className="mt-1 text-sm text-ink-2"><T hi="Aapka progress aur notes safe hain. Renew karte hi wahin se continue kar paoge." en="Your progress and notes are safe. Renew to pick up where you left off." /></p>
            <Link href={`/checkout?plan=single&course=${course.slug}`} className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white no-underline"><T hi="Renew karo" en="Renew" /></Link>
          </div>
        )}
        {access === "preview" && (
          <div className="mt-5 rounded-2xl bg-page p-4">
            <p className="font-semibold"><T hi="Free preview lessons khule hain. Poora course unlock karne ke liye enroll karo." en="Free preview lessons are open. Enroll to unlock the full course." /></p>
            <Link href={`/courses/${course.slug}`} className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-navy px-4 text-sm font-bold text-white no-underline"><T hi="Course aur plans dekho" en="See course and plans" /></Link>
          </div>
        )}
      </section>

      {info && (
        <details className="card group mt-4 p-6" open={prog.done === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <span>
              <span className="block font-display text-lg font-bold"><T hi="Course brochure: fayde, scope, job roles, growth" en="Course brochure: benefits, scope, job roles, growth" /></span>
              <span className="block text-sm text-ink-2"><T hi="Shuru karne se pehle jaan lo yeh course aapko kahan le ja sakta hai." en="Before you start, see where this course can take you." /></span>
            </span>
            <span aria-hidden className="text-xl text-ink-3 transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <div className="mt-5"><CourseBrochure course={info} showModules={false} /></div>
        </details>
      )}

      {lessons.length === 0 && (
        <section className="card mt-4 p-6">
          <p className="font-semibold"><T hi="Is course ke lessons jald aa rahe hain." en="Lessons for this course are coming soon." /></p>
          <p className="mt-1 text-sm text-ink-2"><T hi="Lessons add hote hi aapko email karenge. Aapka access tab tak chalta rahega." en="We'll email you as soon as lessons are added. Your access keeps running meanwhile." /></p>
        </section>
      )}

      {course.outcomes.length > 0 && (
        <section className="card mt-4 p-6">
          <h2 className="font-display text-lg font-bold"><T hi="Is course ke baad aap kar paoge" en="After this course you will be able to" /></h2>
          <ul className="mt-3 space-y-2 text-sm">
            {course.outcomes.map((o) => <li key={o} className="flex gap-2"><span className="text-[#16A34A]">✓</span>{o}</li>)}
          </ul>
        </section>
      )}
    </PlayerShell>
  );
}
