import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { T } from "@/components/T";
import { VisualFx } from "@/components/learn/VisualFx";
import { renderLesson } from "@/lib/markdown";
import { careerGuide, careerGuides } from "@/lib/career";
import { STUDENT_NAV } from "../../nav";

export const metadata: Metadata = { title: "Career Kit", robots: { index: false } };

export default async function CareerGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requireUser(`/dashboard/career/${slug}`);
  const g = careerGuide(slug);
  if (!g) notFound();
  const all = careerGuides();
  const i = all.findIndex((x) => x.slug === slug);
  const next = all[i + 1];
  const hi = renderLesson(g.bodyHi);
  const en = renderLesson(g.bodyEn);
  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/career" title="Career Kit"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      <Link href="/dashboard/career" className="text-sm font-semibold text-coral-text"><T hi="← Saare guides" en="← All guides" /></Link>
      <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl"><T hi={g.title} en={g.titleEn} /></h1>
      <article className="card mt-4 max-w-3xl p-5 sm:p-7">
        <div className="t-hi"><div className="lesson-body" dangerouslySetInnerHTML={{ __html: hi.html }} /></div>
        <div className="t-en"><div className="lesson-body" dangerouslySetInnerHTML={{ __html: en.html }} /></div>
      </article>
      {next && (
        <Link href={`/dashboard/career/${next.slug}`} className="card mt-4 flex max-w-3xl items-center justify-between gap-3 p-4 no-underline">
          <span><span className="block text-xs text-ink-3"><T hi="Agla guide" en="Next guide" /></span><span className="font-semibold text-navy"><T hi={next.title} en={next.titleEn} /></span></span>
          <span aria-hidden="true">→</span>
        </Link>
      )}
      <VisualFx />
    </AppShell>
  );
}
