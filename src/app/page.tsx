import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CourseCard } from "@/components/CourseCard";
import { CATEGORIES, COURSES, PHASE1_NUMS, byNum, CAREER_PATHS } from "@/data/courses";

const WHY = [
  ["Recruiters ne banaya", "Wahi skills jo companies actually maangti hain, kyunki hum roz hiring karte hain."],
  ["Easy teaching (SAMJHO)", "Story, analogy, chhote chunks, quick quiz, practice aur revision. Roz sirf 15 minute."],
  ["Verified certificate", "Final test pass karo, QR-verified certificate lo aur LinkedIn pe lagao."],
  ["Career guidance", "Resume, LinkedIn aur interview prep, recruiter ki nazar se."],
];

export default function Home() {
  const launch = PHASE1_NUMS.map(byNum);
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4">
        <section className="relative mt-6 overflow-hidden rounded-3xl bg-coral px-6 py-12 sm:px-10">
          <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#F4897E]" />
          <span className="relative inline-block rounded-full bg-navy px-3 py-1.5 text-xs font-bold tracking-wider text-white">LAUNCHING SOON</span>
          <h1 className="relative mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            50 career courses. Job-ready skills, apni language mein.
          </h1>
          <p className="relative mt-3 max-w-2xl text-lg leading-relaxed">
            Hinglish + English · Verified certificate · Career guidance · Daily reminders se course poora karo.
          </p>
          <div className="relative mt-6 flex flex-wrap gap-3">
            <Link href="/courses" className="inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white">Courses dekho</Link>
            <Link href="/career-paths" className="inline-flex min-h-12 items-center rounded-2xl bg-white px-6 font-bold text-navy">Career path chuno</Link>
          </div>
        </section>

        <section aria-label="Why Techy Recruit Academy" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(([t, d]) => (
            <div key={t} className="card p-5">
              <h2 className="font-display text-lg font-bold">{t}</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-2">{d}</p>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-bold">Sabse pehle launch hone wale courses</h2>
            <Link href="/courses" className="text-sm font-semibold text-coral-text">Saare {COURSES.length} courses →</Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {launch.map((c) => <CourseCard key={c.num} course={c} />)}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">{CATEGORIES.length} categories</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/courses?category=${c.id}`} className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold shadow-sm">
                {c.name}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl bg-navy p-8 text-white">
          <h2 className="font-display text-2xl font-bold">Confused ki kya seekhein?</h2>
          <p className="mt-2 text-[#E2E4F3]">Apni pasand se career path chuno: {CAREER_PATHS.length} paths, har path ke saath bonus Career Path Certificate.</p>
          <Link href="/career-paths" className="mt-5 inline-flex min-h-12 items-center rounded-2xl bg-coral-dark px-6 font-bold">Career paths dekho</Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
