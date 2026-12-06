import Link from "next/link";
import { T } from "@/components/T";
import { CareerScopeBlock } from "@/components/CareerScope";
import type { Course } from "@/data/courses";
import { scopeFor } from "@/data/career-scope";

// Single-course brochure: who it is for, duration, modules, capstone, then
// benefits, job roles, salary, growth and employers. Same content on the
// course page, at the start of the course (learn home) and in the PDF.
export function CourseBrochure({ course, showModules = true, pdfLink = true }: { course: Course; showModules?: boolean; pdfLink?: boolean }) {
  const scope = scopeFor(course);
  return (
    <div>
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-xl bg-page p-3"><dt className="text-ink-3"><T hi="Kiske liye" en="Who it is for" /></dt><dd className="mt-0.5 font-semibold">{course.audience}</dd></div>
        <div className="rounded-xl bg-page p-3"><dt className="text-ink-3"><T hi="Level aur samay" en="Level and duration" /></dt><dd className="mt-0.5 font-semibold">{course.level} · {course.weeks} <T hi="hafte (8-10 ghante / hafta)" en="weeks (8-10 hours / week)" /></dd></div>
        <div className="rounded-xl bg-page p-3 sm:col-span-2"><dt className="text-ink-3">Capstone project</dt><dd className="mt-0.5 font-semibold">{course.capstone}</dd></div>
      </dl>
      {showModules && (
        <>
          <h3 className="mt-5 font-display text-lg font-bold"><T hi="Aap kya seekhoge" en="What you will learn" /></h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink-2">
            {course.modules.map((m) => <li key={m}>{m}</li>)}
          </ol>
        </>
      )}
      <div className="mt-5"><CareerScopeBlock scope={scope} /></div>
      {pdfLink && (
        <p className="mt-4 print:hidden">
          <Link href={`/courses/${course.slug}/brochure`} className="text-sm font-semibold underline"><T hi="Is course ka brochure (PDF) download karo" en="Download this course's brochure (PDF)" /></Link>
        </p>
      )}
    </div>
  );
}
