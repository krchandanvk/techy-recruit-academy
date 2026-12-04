import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { COURSES, getCourse, getCategory, CAREER_PATHS } from "@/data/courses";
import { DURATIONS, SINGLE_MRP, PLANS, inr, totalMonths, type Duration } from "@/lib/pricing";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  return c ? { title: c.title, description: `${c.title}: ${c.weeks} hafte, ${c.level}. ${c.outcome}.` } : {};
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const cat = getCategory(course.category);
  const paths = CAREER_PATHS.filter((p) => p.courseNums.includes(course.num));
  const single = PLANS[0];

  return (
    <>
      <SiteHeader active="/courses" />
      <main className="mx-auto max-w-6xl px-4">
        <nav aria-label="Breadcrumb" className="mt-6 text-sm text-ink-2">
          <Link href="/courses">Courses</Link> / <Link href={`/courses?category=${cat.id}`}>{cat.name}</Link>
        </nav>
        <div className="mt-3 flex flex-wrap items-start gap-6">
          <div className="min-w-0 flex-[999_1_560px]">
            <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: cat.tint, color: cat.text }}>{cat.name} · #{course.num}</span>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{course.title}</h1>
            <p className="mt-2 text-ink-2">Kis ke liye: {course.audience}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <span className="rounded-lg bg-white px-3 py-1.5">{course.level}</span>
              <span className="rounded-lg bg-white px-3 py-1.5">{course.weeks} hafte (8-10 ghante / hafta)</span>
              <span className="rounded-lg bg-white px-3 py-1.5">Hinglish + English</span>
              <span className="rounded-lg bg-white px-3 py-1.5">Free certificate</span>
            </div>

            <section className="card mt-6 p-6">
              <h2 className="font-display text-xl font-bold">Aap kya seekhoge</h2>
              <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                {course.modules.map((m, i) => (
                  <li key={m} className="flex gap-3 rounded-xl bg-page p-3 text-sm">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-navy text-xs font-bold text-white">{i + 1}</span>
                    {m}
                  </li>
                ))}
              </ol>
            </section>

            <section className="card mt-4 p-6">
              <h2 className="font-display text-xl font-bold">Capstone project</h2>
              <p className="mt-2 text-ink-2">{course.capstone}</p>
              <h2 className="mt-5 font-display text-xl font-bold">Career outcome</h2>
              <p className="mt-2 text-ink-2">{course.outcome}</p>
            </section>

            <section className="card mt-4 p-6">
              <h2 className="font-display text-xl font-bold">Har course mein milega</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
                <li>6-12 minute ke lessons (SAMJHO method), quizzes, cheat sheets, flashcards</li>
                <li>3+ portfolio projects aur 1 capstone</li>
                <li>Daily reminders, streaks aur 60-day revision cards</li>
                <li>Free certificate: final test 60%+ (course 100%, quizzes 60%+, 1 project ke baad)</li>
                <li>Career guidance kit: resume, LinkedIn, interview prep</li>
              </ul>
            </section>
          </div>

          <aside aria-label="Plans" className="flex-[1_1_300px] lg:sticky lg:top-4">
            <div className="card p-6">
              <h2 className="font-display text-xl font-bold">Is course ke plans</h2>
              {(["6m", "12m"] as Duration[]).map((d) => (
                <div key={d} className={`mt-3 rounded-2xl p-4 ${d === "12m" ? "border-2 border-coral-dark bg-coral-tint" : "border border-slate-200"}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold">{DURATIONS[d].label}</span>
                    {d === "12m" && <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] font-bold text-white">Best value</span>}
                  </div>
                  <div className="mt-1 text-sm text-ink-3"><s>{inr(SINGLE_MRP[d])}</s></div>
                  <div className="font-display text-2xl font-bold">{inr(single.price[d])} <span className="text-sm font-medium text-ink-2">+ GST</span></div>
                  <div className="text-xs text-ink-2">Total {totalMonths(d)} mahine access</div>
                </div>
              ))}
              <button disabled className="mt-4 min-h-12 w-full cursor-not-allowed rounded-2xl bg-coral-dark font-bold text-white opacity-80">
                Enrollment launch pe khulega
              </button>
              <p className="mt-2 text-center text-xs text-ink-3">No-refund policy · pehle free preview lessons dekh lo</p>
            </div>
            {paths.length > 0 && (
              <div className="card mt-4 p-6">
                <h2 className="font-display text-lg font-bold">Career Path mein sasta</h2>
                {paths.map((p) => (
                  <Link key={p.slug} href={`/career-paths#${p.slug}`} className="mt-2 block rounded-xl bg-page p-3 text-sm">
                    <span className="font-semibold">{p.name}</span> · {p.courseNums.length} courses · ₹1,999 + GST (12M)
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
