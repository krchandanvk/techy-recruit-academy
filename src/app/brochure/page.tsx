import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/T";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { PrintButton } from "@/components/PrintButton";
import { CareerScopeBlock } from "@/components/CareerScope";
import { COURSES, getCategory } from "@/data/courses";
import { scopeFor } from "@/data/career-scope";
import { getReadyNums } from "@/lib/availability";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Course Brochure: career scope, job roles, salary",
  description: "Techy Recruit Academy courses: kya seekhoge, kaun si jobs, salary by experience, hiring companies aur cities.",
};

// Printable brochure of every course that is live, with career scope. "Download PDF" uses the browser's Save as PDF.
export default async function BrochurePage() {
  const ready = new Set(await getReadyNums());
  const live = COURSES.filter((c) => ready.has(c.num));
  const soon = COURSES.filter((c) => !ready.has(c.num));

  return (
    <>
      <div className="print:hidden"><SiteHeader /></div>
      <main className="mx-auto max-w-4xl px-5 py-10 print:max-w-none print:px-0 print:py-0">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold">Techy Recruit Academy: <T hi="Course Brochure" en="Course Brochure" /></h1>
            <p className="mt-2 text-ink-2">
              <T
                hi={`${live.length} courses abhi live. Har course: kya seekhoge, kaun si jobs, salary by experience, companies aur cities.`}
                en={`${live.length} courses live now. For each: what you learn, job roles, salary by experience, companies and cities.`}
              />
            </p>
          </div>
          <PrintButton className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white print:hidden"><T hi="PDF download karo" en="Download PDF" /></PrintButton>
        </header>
        <p className="mt-2 text-xs text-ink-2 print:hidden">
          <T hi="Print window mein 'Save as PDF' chuno." en="Choose 'Save as PDF' in the print window." />
        </p>

        {live.map((c) => {
          const scope = scopeFor(c);
          const cat = getCategory(c.category);
          return (
            <section key={c.num} className="card mt-6 p-6 print:break-before-page print:border-0 print:shadow-none">
              <p className="text-sm font-semibold" style={{ color: cat.text }}>{cat.name} · {c.level} · {c.weeks} <T hi="hafte" en="weeks" /></p>
              <h2 className="mt-1 font-display text-2xl font-bold">
                <Link href={`/courses/${c.slug}`} className="hover:underline">#{c.num} {c.title}</Link>
              </h2>
              <Link href={`/courses/${c.slug}/brochure`} className="text-sm font-semibold underline print:hidden"><T hi="Sirf is course ka brochure" en="This course only" /></Link>
              <p className="mt-1 text-sm text-ink-2"><T hi="Kiske liye: " en="For: " />{c.audience}</p>

              <h3 className="mt-4 font-display text-lg font-bold"><T hi="Kya seekhoge" en="What you learn" /></h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
                {c.modules.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <p className="mt-3 text-ink-2"><strong>Capstone: </strong>{c.capstone}</p>

              <div className="mt-5 border-t border-slate-200 pt-5">
                <CareerScopeBlock scope={scope} compact />
              </div>
            </section>
          );
        })}

        {soon.length > 0 && (
          <section className="card mt-6 p-6 print:break-before-page print:border-0 print:shadow-none">
            <h2 className="font-display text-xl font-bold"><T hi="Jald aa rahe courses" en="Coming soon" /></h2>
            <ul className="mt-3 grid gap-x-6 gap-y-1 text-sm text-ink-2 sm:grid-cols-2">
              {soon.map((c) => <li key={c.num}>#{c.num} {c.title}: {c.outcome}</li>)}
            </ul>
          </section>
        )}

        <p className="mt-8 text-sm text-ink-2">academy.techyrecruit.com · academy@techyrecruit.com</p>
      </main>
      <div className="print:hidden"><SiteFooter /></div>
    </>
  );
}
