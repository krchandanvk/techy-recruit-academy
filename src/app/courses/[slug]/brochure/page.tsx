import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { T } from "@/components/T";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { PrintButton } from "@/components/PrintButton";
import { CourseBrochure } from "@/components/CourseBrochure";
import { COURSES, getCourse, getCategory } from "@/data/courses";

export const revalidate = 300;

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  return c ? { title: `${c.title}: brochure`, description: `${c.title}: fayde, job roles, salary, growth aur hiring companies.` } : {};
}

// Printable brochure for one course. "Download PDF" uses the browser's Save as PDF.
export default async function CourseBrochurePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const cat = getCategory(course.category);
  return (
    <>
      <div className="print:hidden"><SiteHeader active="/courses" /></div>
      <main className="mx-auto max-w-4xl px-5 py-10 print:max-w-none print:px-0 print:py-0">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-2 print:hidden">
          <Link href="/courses">Courses</Link> / <Link href={`/courses/${course.slug}`}>{course.title}</Link> / Brochure
        </nav>
        <header className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold" style={{ color: cat.text }}>Techy Recruit Academy · {cat.name} · #{course.num}</p>
            <h1 className="mt-1 font-display text-3xl font-bold">{course.title}</h1>
          </div>
          <PrintButton className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white print:hidden"><T hi="PDF download karo" en="Download PDF" /></PrintButton>
        </header>
        <p className="mt-2 text-xs text-ink-2 print:hidden"><T hi="Print window mein 'Save as PDF' chuno." en="Choose 'Save as PDF' in the print window." /></p>
        <section className="card mt-6 p-6 print:border-0 print:p-0 print:shadow-none">
          <CourseBrochure course={course} pdfLink={false} />
        </section>
        <p className="mt-8 text-sm text-ink-2">academy.techyrecruit.com/courses/{course.slug} · academy@techyrecruit.com</p>
      </main>
      <div className="print:hidden"><SiteFooter /></div>
    </>
  );
}
