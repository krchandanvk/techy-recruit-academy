import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { LEGAL, LEGAL_UPDATED } from "@/lib/legal";

export function generateStaticParams() {
  return Object.keys(LEGAL).map((page) => ({ page }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const p = LEGAL[page];
  return p ? { title: p.title, description: p.summary } : { title: "Legal" };
}

export default async function LegalPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const p = LEGAL[page];
  if (!p) notFound();
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold">{p.title}</h1>
        <p className="mt-2 text-ink-2">{p.summary}</p>
        <p className="mt-1 text-sm text-ink-3">Last updated: {LEGAL_UPDATED}</p>
        <div className="card mt-6 space-y-6 p-6 leading-relaxed text-ink-2 md:p-8">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-lg font-bold text-navy">{s.h}</h2>
              {s.p?.map((t) => <p key={t} className="mt-2">{t}</p>)}
              {s.list && (
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  {s.list.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-3">
          Questions? See our <Link href="/contact" className="text-coral-text underline">Contact Us</Link> page.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
