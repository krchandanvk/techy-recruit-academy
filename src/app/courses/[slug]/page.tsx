import type { Metadata } from "next";
import { T } from "@/components/T";
import Link from "next/link";
import { StaffCourseLink } from "@/components/StaffCourseLink";
import { WaitlistForm } from "@/components/WaitlistForm";
import { getReadyNums } from "@/lib/availability";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { COURSES, getCourse, getCategory, CAREER_PATHS } from "@/data/courses";
import { SINGLE, tier } from "@/lib/pricing";
import { Money } from "@/components/Money";
import { CourseBrochure } from "@/components/CourseBrochure";
import { ShareCourse } from "@/components/ShareCourse";

const PAYMENTS = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

// Static pages, refreshed every 5 minutes (and on admin publish) so "Coming soon" stays correct.
export const revalidate = 300;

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
  const pathTier = tier("career_path");
  const ready = (await getReadyNums()).includes(course.num);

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
            {!ready && <span className="ml-2 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#92400E]"><T hi="Jald aa raha hai" en="Coming soon" /></span>}
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{course.title}</h1>
            <p className="mt-2 text-ink-2"><T hi="Kis ke liye:" en="Who it is for:" /> {course.audience}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <span className="rounded-lg bg-white px-3 py-1.5">{course.level}</span>
              <span className="rounded-lg bg-white px-3 py-1.5">{course.weeks} <T hi="hafte (8-10 ghante / hafta)" en="weeks (8-10 hours / week)" /></span>
              <span className="rounded-lg bg-white px-3 py-1.5">Hinglish + English</span>
              <span className="rounded-lg bg-white px-3 py-1.5"><T hi="Free certificate" en="Free certificate" /></span>
            </div>

            <section className="card mt-6 p-6" id="brochure">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-bold"><T hi="Course brochure: fayde, scope, job roles, salary" en="Course brochure: benefits, scope, job roles, salary" /></h2>
                <Link href={`/courses/${course.slug}/brochure`} className="text-sm font-semibold underline"><T hi="PDF download" en="Download PDF" /></Link>
              </div>
              <div className="mt-4"><CourseBrochure course={course} pdfLink={false} /></div>
            </section>

            <section className="card mt-4 p-6">
              <h2 className="font-display text-xl font-bold"><T hi="Har course mein milega" en="Included in every course" /></h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
                <li><T hi="6-12 minute ke lessons (SAMJHO method), quizzes, cheat sheets, flashcards" en="6-12 minute lessons (SAMJHO method), quizzes, cheat sheets, flashcards" /></li>
                <li><T hi="3+ portfolio projects aur 1 capstone" en="3+ portfolio projects and 1 capstone" /></li>
                <li><T hi="Daily reminders, streaks aur 60-day revision cards" en="Daily reminders, streaks and 60-day revision cards" /></li>
                <li><T hi="Free certificate: final test 60%+ (course 100%, quizzes 60%+, 1 project ke baad)" en="Free certificate: 60%+ on the final test (after 100% of the course, 60%+ in quizzes and 1 project)" /></li>
                <li><T hi="Career guidance kit: resume, LinkedIn, interview prep" en="Career guidance kit: resume, LinkedIn, interview prep" /></li>
              </ul>
            </section>
          </div>

          <aside id="plans" aria-label="Plans" className="flex-[1_1_300px] scroll-mt-4 lg:sticky lg:top-4">
            <div className="card p-6">
              <h2 className="font-display text-xl font-bold"><T hi="Is course ke plans" en="Plans for this course" /></h2>
              <div className="mt-3 rounded-2xl border-2 border-coral-dark bg-coral-tint p-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold"><T hi="Single course · 6 mahine access" en="Single course · 6 months of access" /></span>
                  <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-xs font-bold text-[#166534]">{SINGLE.discountLabel}</span>
                </div>
                <div className="mt-1 text-sm text-ink-3"><s><Money inr={SINGLE.inr.original} usd={SINGLE.usd.original} /></s></div>
                <div className="font-display text-2xl font-bold"><Money inr={SINGLE.inr.final} usd={SINGLE.usd.final} /> <span className="text-sm font-medium text-ink-3"><T hi="GST shamil" en="incl. GST" /></span></div>
                <div className="text-xs text-ink-2"><T hi="Certificate free · checkout pe koi extra tax nahi" en="Free certificate · no extra tax at checkout" /></div>
              </div>
              {!ready ? (
                <>
                  <p className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]">
                    <T hi="Yeh course abhi ban raha hai, isliye abhi khareed nahi sakte. Launch hote hi isi price pe milega." en="This course is still being built, so it can't be bought yet. It launches at this price." />
                  </p>
                  <WaitlistForm courseNum={course.num} />
                </>
              ) : PAYMENTS ? (
                <Link href={`/checkout?plan=single&course=${course.slug}`} className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-coral-dark font-bold text-white">
                  <T hi="Abhi enroll karo" en="Enroll now" />
                </Link>
              ) : (
                <button disabled className="mt-4 min-h-12 w-full cursor-not-allowed rounded-2xl bg-coral-dark font-bold text-white opacity-80">
                  <T hi="Enrollment launch pe khulega" en="Enrollment opens at launch" />
                </button>
              )}
              <StaffCourseLink slug={course.slug} />
              <p className="mt-2 text-center text-xs text-ink-3"><T hi="No-refund policy · pehle free preview lessons dekh lo" en="No-refund policy · watch the free preview lessons first" /></p>
            </div>
            {ready && <div className="mt-4"><ShareCourse slug={course.slug} title={course.title} /></div>}
            {paths.length > 0 && (
              <div className="card mt-4 p-6">
                <h2 className="font-display text-lg font-bold"><T hi="Career Course mein sasta" en="Cheaper in a Career Course" /></h2>
                {paths.map((p) => (
                  <Link key={p.slug} href={`/career-courses#${p.slug}`} className="mt-2 block rounded-xl bg-page p-3 text-sm">
                    <span className="font-semibold">{p.name}</span> · {p.courseNums.length} courses · <Money inr={pathTier.inr.final} usd={pathTier.usd.final} /> <T hi="(1 saal, GST shamil)" en="(1 year, incl. GST)" />
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
        {/* Mobile: price and enroll always one tap away (desktop has the sticky plans card) */}
        <div className="h-20 lg:hidden" aria-hidden="true" />
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-display text-xl font-bold leading-tight"><Money inr={SINGLE.inr.final} usd={SINGLE.usd.final} /> <span className="text-xs font-medium text-ink-3"><T hi="GST shamil" en="incl. GST" /></span></div>
              <div className="text-xs text-ink-3"><s><Money inr={SINGLE.inr.original} usd={SINGLE.usd.original} /></s> <span className="font-bold text-green-700">{SINGLE.discountLabel}</span> · <T hi="6 mahine access" en="6 months access" /></div>
            </div>
            {ready && PAYMENTS ? (
              <Link href={`/checkout?plan=single&course=${course.slug}`} className="inline-flex min-h-12 flex-none items-center rounded-2xl bg-coral-dark px-5 font-bold text-white">
                <T hi="Enroll karo" en="Enroll now" />
              </Link>
            ) : (
              <a href="#plans" className="inline-flex min-h-12 flex-none items-center rounded-2xl bg-navy px-5 font-bold text-white">
                {ready ? <T hi="Plans dekho" en="See plans" /> : <T hi="Launch pe batana" en="Notify me" />}
              </a>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
