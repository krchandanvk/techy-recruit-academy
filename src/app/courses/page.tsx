import type { Metadata } from "next";
import { T } from "@/components/T";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CourseCard } from "@/components/CourseCard";
import { CATEGORIES, COURSES } from "@/data/courses";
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

  return (
    <>
      <SiteHeader active="/courses" />
      <main className="mx-auto max-w-6xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold">{activeCat ? activeCat.name : <T hi={`Saare ${COURSES.length} courses`} en={`All ${COURSES.length} courses`} />}</h1>
        <form className="mt-4 flex flex-wrap gap-2" action="/courses">
          {category && <input type="hidden" name="category" value={category} />}
          <label htmlFor="q" className="sr-only">Search courses</label>
          <input id="q" name="q" defaultValue={q} placeholder="Search: Excel, AWS, SEO, Tally..." className="min-h-12 flex-1 rounded-2xl border-0 bg-white px-4 shadow-sm" />
          <button className="min-h-12 rounded-2xl bg-navy px-6 font-bold text-white"><T hi="Dhundho" en="Search" /></button>
        </form>
        <nav aria-label="Categories" className="mt-4 flex flex-wrap gap-2">
          <Link href="/courses" className={`rounded-full px-4 py-2.5 text-sm font-semibold ${!category ? "bg-navy text-white" : "bg-white shadow-sm"}`}><T hi="Sab" en="All" /></Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={`/courses?category=${c.id}`} className={`rounded-full px-4 py-2.5 text-sm font-semibold ${category === c.id ? "bg-navy text-white" : "bg-white shadow-sm"}`}>
              {c.name}
            </Link>
          ))}
        </nav>
        <p className="mt-4 text-sm text-ink-2">{list.length} courses · <T hi={`${list.filter((c) => ready.has(c.num)).length} abhi available, baaki jald aa rahe hain`} en={`${list.filter((c) => ready.has(c.num)).length} available now, the rest coming soon`} /></p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => <CourseCard key={c.num} course={c} ready={ready.has(c.num)} />)}
        </div>
        {list.length === 0 && (
          <p className="card mt-4 p-6 text-center text-ink-2"><T hi="Koi course nahi mila. Doosra keyword try karo." en="No courses found. Try another keyword." /></p>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
