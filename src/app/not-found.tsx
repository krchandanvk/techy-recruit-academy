import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/T";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

export const metadata: Metadata = { title: "Page nahi mila", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-xl px-4">
        <div className="card mt-12 p-8 text-center">
          <p className="font-display text-5xl font-bold text-coral-text">404</p>
          <h1 className="mt-2 font-display text-2xl font-bold"><T hi="Yeh page nahi mila" en="This page wasn't found" /></h1>
          <p className="mt-2 text-ink-2">
            <T hi="Link galat ho sakta hai, ya yeh page hata diya gaya hai." en="The link may be wrong, or this page has been removed." />
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href="/" className="inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white"><T hi="Homepage" en="Home" /></Link>
            <Link href="/courses" className="inline-flex min-h-12 items-center rounded-2xl border border-slate-300 bg-white px-6 font-bold"><T hi="Courses dekho" en="Browse courses" /></Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
