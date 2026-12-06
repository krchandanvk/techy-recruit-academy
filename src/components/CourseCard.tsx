import Link from "next/link";
import { T } from "@/components/T";
import type { Course } from "@/data/courses";
import { getCategory } from "@/data/courses";
import { SINGLE } from "@/lib/pricing";
import { Money } from "@/components/Money";
import { scopeFor } from "@/data/career-scope";

export function CourseCard({ course, ready = true }: { course: Course; ready?: boolean }) {
  const cat = getCategory(course.category);
  const scope = scopeFor(course);
  const start = scope.ctc?.[0];
  return (
    <article className="card flex w-full flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: cat.tint, color: cat.text }}>
          {cat.name}
        </span>
        {ready ? (
          <span className="text-xs text-ink-3">#{course.num}</span>
        ) : (
          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#92400E]"><T hi="Jald aa raha hai" en="Coming soon" /></span>
        )}
      </div>
      <h3 className="min-h-11 font-display text-[17px] font-bold leading-snug">
        <Link href={`/courses/${course.slug}`} className="hover:underline">
          {course.title}
        </Link>
      </h3>
      <div className="flex flex-wrap gap-1.5 text-xs text-ink-2">
        <span className="rounded-lg bg-page px-2 py-1">{course.level}</span>
        <span className="rounded-lg bg-page px-2 py-1">{course.weeks} <T hi={course.weeks === 1 ? "hafta" : "hafte"} en={course.weeks === 1 ? "week" : "weeks"} /></span>
        <span className="rounded-lg bg-page px-2 py-1">Hinglish + English</span>
      </div>
      <p className="text-sm text-ink-2"><strong className="text-navy"><T hi="Job roles: " en="Job roles: " /></strong>{scope.roles.slice(0, 2).join(", ")}</p>
      {start && start.fresher !== "—" && (
        <p className="text-sm text-ink-2"><strong className="text-navy"><T hi="Shuruaati salary: " en="Starting salary: " /></strong>{start.fresher} <span className="text-xs text-ink-3">({start.title})</span></p>
      )}
      <p className="text-sm text-ink-2">
        <T hi="Free certificate · projects · daily reminders" en="Free certificate · projects · daily reminders" />
        {" · "}<Link href={`/courses/${course.slug}#brochure`} className="font-semibold underline"><T hi="Brochure" en="Brochure" /></Link>
      </p>
      <div className="mt-auto flex items-end justify-between gap-2">
        <div>
          <div className="text-xs text-ink-3">
            <s><Money inr={SINGLE.inr.original} usd={SINGLE.usd.original} /></s> <span className="font-bold text-green-700">{SINGLE.discountLabel}</span>
          </div>
          <div className="font-display text-lg font-bold">
            <Money inr={SINGLE.inr.final} usd={SINGLE.usd.final} /> <span className="text-xs font-medium text-ink-3"><T hi="GST shamil" en="incl. GST" /></span>
          </div>
        </div>
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white"
        >
          {ready ? <T hi="Details dekho" en="View details" /> : <T hi="Launch pe batana" en="Notify me" />}
        </Link>
      </div>
    </article>
  );
}
