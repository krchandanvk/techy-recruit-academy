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
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <Link href="/dashboard" className="text-sm font-semibold text-coral-text no-underline">← <T hi="Dashboard" en="Dashboard" /></Link>
          <Link href={`/learn/${course.slug}`} className="min-w-0 flex-1 truncate font-display font-bold text-navy no-underline">{course.title}</Link>
          <div className="flex items-center gap-2 text-xs text-ink-3" aria-label={`${percent}% complete`}>
            <span className="h-2 w-24 overflow-hidden rounded-full bg-page"><span className="block h-full bg-coral-dark" style={{ width: `${percent}%` }} /></span>
            {percent}%
          </div>
          <LangSwitch />
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[18rem_1fr]">
        <nav aria-label="Lessons" className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
          <details className="card p-3 lg:!block" open>
            <summary className="cursor-pointer px-1 text-sm font-bold lg:hidden"><T hi="Saare lessons" en="All lessons" /></summary>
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
                              className={`flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm no-underline ${active ? "bg-navy text-white" : "text-navy hover:bg-page"}`}
                            >
                              <span aria-hidden className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] ${done ? "bg-[#16A34A] text-white" : active ? "border border-white" : "border border-slate-300"}`}>
                                {done ? "✓" : !open ? "🔒" : ""}
                              </span>
                              <span className="min-w-0 flex-1">{l.title}</span>
                              {l.type === "task" && <span className={`text-[10px] ${active ? "text-white/80" : "text-coral-text"}`}>Task</span>}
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
          </details>
        </nav>
        <main id="main" className="min-w-0">{children}</main>
      </div>
      {access === "full" && <Watermark user={user} />}
    </div>
  );
}
