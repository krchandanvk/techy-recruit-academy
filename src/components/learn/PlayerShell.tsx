import Link from "next/link";
import type { User } from "@prisma/client";
import { T } from "@/components/T";
import { LangSwitch } from "@/components/LangSwitch";
import type { Access, LoadedCourse } from "@/lib/learn";

type ProgressMap = Map<string, { completedAt: Date | null }>;

/** Faint repeating name + email over paid content, so screenshots are traceable. */
export function Watermark({ user }: { user: User }) {
  const label = `${user.name} · ${user.email}`.replace(/[<>&"']/g, "");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='420' height='220'><text x='10' y='120' transform='rotate(-20 210 110)' font-family='sans-serif' font-size='14' fill='%231e2148' fill-opacity='0.07'>${encodeURIComponent(label)}</text></svg>`;
  return <div aria-hidden className="pointer-events-none fixed inset-0 z-40" style={{ backgroundImage: `url("data:image/svg+xml;utf8,${svg}")` }} />;
}

export function PlayerShell({
  user, course, access, progress, activeLessonId, percent, children,
}: {
  user: User; course: LoadedCourse; access: Access; progress: ProgressMap; activeLessonId?: string; percent: number; children: React.ReactNode;
}) {
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const activePos = activeLessonId ? allLessons.findIndex((l) => l.id === activeLessonId) + 1 : 0;
  const list = (
    <>
            <ol className="space-y-4 p-1">
              {course.modules.map((m, mi) => (
                <li key={m.id}>
                  <p className="text-xs font-bold uppercase tracking-wide text-ink-3">{mi + 1}. {m.title}</p>
                  {m.lessons.length === 0 ? (
                    <p className="mt-1 text-xs text-ink-3"><T hi="Lessons jald aa rahe hain" en="Lessons coming soon" /></p>
                  ) : (
                    <ul className="mt-1 space-y-0.5">
                      {m.lessons.map((l) => {
                        const open = access === "full" || l.isFreePreview;
                        const done = !!progress.get(l.id)?.completedAt;
                        const active = l.id === activeLessonId;
                        return (
                          <li key={l.id}>
                            <Link
                              href={open ? `/learn/${course.slug}/${l.id}` : `/learn/${course.slug}`}
                              aria-current={active ? "page" : undefined}
                              className={`flex items-start gap-2 rounded-lg px-2 py-2 text-sm no-underline lg:py-1.5 ${active ? "bg-navy text-white" : "text-navy hover:bg-page"}`}
                            >
                              <span aria-hidden className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-xs ${done ? "bg-[#16A34A] text-white" : active ? "border border-white" : "border border-slate-300"}`}>
                                {done ? "✓" : !open ? "🔒" : ""}
                              </span>
                              <span className="min-w-0 flex-1">{l.title}</span>
                              {l.type === "task" && <span className={`text-xs ${active ? "text-white/80" : "text-coral-text"}`}>Task</span>}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {m.lessons.some((l) => l._count.questions > 0) && access === "full" && (
                    <Link href={`/learn/${course.slug}/quiz/${m.id}`} className="mt-1 block rounded-lg px-2 py-1.5 text-sm font-semibold text-coral-text no-underline hover:bg-page">
                      ✎ <T hi="Module quiz" en="Module quiz" />
                    </Link>
                  )}
                </li>
              ))}
            </ol>
            {access === "full" && (
              <Link href={`/test/${course.slug}`} className="mt-3 flex items-center gap-2 rounded-xl border border-coral bg-coral-tint px-3 py-2.5 text-sm font-bold text-coral-text no-underline hover:bg-white">
                <span aria-hidden="true">🎓</span> <T hi="Final test aur certificate" en="Final test and certificate" />
              </Link>
            )}
    </>
  );
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3">
          <Link href="/dashboard" aria-label="Dashboard" className="inline-flex min-h-10 flex-none items-center rounded-lg px-1 text-sm font-semibold text-coral-text no-underline">←<span className="ml-1 hidden sm:inline"><T hi="Dashboard" en="Dashboard" /></span></Link>
          <Link href={`/learn/${course.slug}`} className="min-w-0 flex-1 truncate font-display text-sm font-bold text-navy no-underline sm:text-base">{course.title}</Link>
          <div className="flex flex-none items-center gap-2 text-xs text-ink-3" aria-label={`${percent}% complete`}>
            <span className="hidden h-2 w-24 overflow-hidden rounded-full bg-page sm:block"><span className="block h-full bg-coral-dark" style={{ width: `${percent}%` }} /></span>
            {percent}%
          </div>
          <div className="flex-none"><LangSwitch /></div>
        </div>
        <div className="h-1 bg-page sm:hidden" aria-hidden="true"><div className="h-full bg-coral-dark" style={{ width: `${percent}%` }} /></div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-4 px-3 py-4 sm:gap-6 sm:px-4 sm:py-6 lg:grid-cols-[18rem_1fr]">
        <nav aria-label="Lessons" className={`${activeLessonId ? "" : "order-2 lg:order-none"} lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto`}>
          {/* Mobile: collapsed on lesson pages so the lesson comes first */}
          <details className="card group p-3 lg:hidden" open={!activeLessonId}>
            <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 px-1 text-sm font-bold">
              <span>
                <T hi="Saare lessons" en="All lessons" />
                {activePos > 0 && <span className="ml-2 font-medium text-ink-3"><T hi={`(${activePos} / ${allLessons.length})`} en={`(${activePos} of ${allLessons.length})`} /></span>}
              </span>
              <span aria-hidden="true" className="text-ink-3 transition-transform group-open:rotate-180">⌄</span>
            </summary>
            {list}
          </details>
          <div className="card hidden p-3 lg:block">{list}</div>
        </nav>
        <main id="main" className={`min-w-0 ${activeLessonId ? "" : "order-1 lg:order-none"}`}>{children}</main>
      </div>
      {access === "full" && <Watermark user={user} />}
    </div>
  );
}
