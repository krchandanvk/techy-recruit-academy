import type { Metadata } from "next";
import { T } from "@/components/T";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CourseCard } from "@/components/CourseCard";
import { CATEGORIES, COURSES, getCategory } from "@/data/courses";
import { getReadyNums } from "@/lib/availability";

export const metadata: Metadata = { title: `All ${COURSES.length} Courses` };

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const { category, q } = await searchParams;
  const query = (q ?? "").trim().toLowerCase();
  let list = COURSES;
  if (category) list = list.filter((c) => c.category === category);
  if (query) list = list.filter((c) => c.title.toLowerCase().includes(query) || c.modules.join(" ").toLowerCase().includes(query));
  const activeCat = CATEGORIES.find((c) => c.id === category);
  // ready courses first, "coming soon" after
  const ready = new Set(await getReadyNums());
  list = [...list].sort((a, b) => Number(ready.has(b.num)) - Number(ready.has(a.num)) || a.num - b.num);
  const live = list.filter((c) => ready.has(c.num));
  const soon = list.filter((c) => !ready.has(c.num));

  return (
    <>
      <SiteHeader active="/courses" />
      <main className="mx-auto max-w-6xl px-4">
        <h1 className="mt-6 font-display text-2xl font-bold sm:mt-8 sm:text-3xl">{activeCat ? activeCat.name : <T hi={`Saare ${COURSES.length} courses`} en={`All ${COURSES.length} courses`} />}</h1>
        <form className="mt-4 flex gap-2" action="/courses" role="search">
          {category && <input type="hidden" name="category" value={category} />}
          <label htmlFor="q" className="sr-only">Search courses</label>
          <input id="q" name="q" defaultValue={q} placeholder="Search: Excel, AWS, SEO, Tally..." type="search" className="min-h-12 min-w-0 flex-1 rounded-2xl border-0 bg-white px-4 shadow-sm" />
          <button className="min-h-12 flex-none rounded-2xl bg-navy px-4 font-bold text-white sm:px-6"><T hi="Dhundho" en="Search" /></button>
        </form>
        <nav aria-label="Categories" className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <Link href="/courses" className={`flex-none whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold ${!category ? "bg-navy text-white" : "bg-white shadow-sm"}`}><T hi="Sab" en="All" /></Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={`/courses?category=${c.id}`} className={`flex-none whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold ${category === c.id ? "bg-navy text-white" : "bg-white shadow-sm"}`}>
              {c.name}
            </Link>
          ))}
        </nav>
        <p className="mt-3 text-sm text-ink-2">{list.length} courses · <T hi={`${live.length} abhi available, baaki jald aa rahe hain`} en={`${live.length} available now, the rest coming soon`} /></p>
        {live.length > 0 && (
          <section aria-labelledby="live-title" className="mt-4">
            <h2 id="live-title" className="font-display text-xl font-bold"><T hi="Abhi shuru kar sakte ho" en="Start today" /> <span className="text-base font-semibold text-ink-3">({live.length})</span></h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {live.map((c) => <CourseCard key={c.num} course={c} ready />)}
            </div>
          </section>
        )}
        {soon.length > 0 && (
          <section aria-labelledby="soon-title" className="mt-10">
            <h2 id="soon-title" className="font-display text-xl font-bold"><T hi="Jald aa rahe hain" en="Coming soon" /> <span className="text-base font-semibold text-ink-3">({soon.length})</span></h2>
            <p className="mt-1 text-sm text-ink-2"><T hi="Course kholo aur 'Launch pe batana' dabao, launch hote hi email milega." en="Open a course and tap 'Notify me' to get an email when it launches." /></p>
            <ul className="card mt-3 divide-y divide-slate-100 p-2">
              {soon.map((c) => {
                const cat = getCategory(c.category);
                return (
                  <li key={c.num}>
                    <Link href={`/courses/${c.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-page">
                      <span className="min-w-0">
                        <span className="block font-semibold leading-snug">{c.title}</span>
                        <span className="text-xs font-semibold" style={{ color: cat.text }}>{cat.name}</span>
                        <span className="text-xs text-ink-3"> · {c.level} · {c.weeks} <T hi="hafte" en="weeks" /></span>
                      </span>
                      <span aria-hidden="true" className="flex-none text-ink-3">›</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        {list.length === 0 && (
          <p className="card mt-4 p-6 text-center text-ink-2"><T hi="Koi course nahi mila. Doosra keyword try karo." en="No courses found. Try another keyword." /></p>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
