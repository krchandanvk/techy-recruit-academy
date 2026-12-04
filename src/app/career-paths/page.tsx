import type { Metadata } from "next";
import { T } from "@/components/T";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CAREER_PATHS, byNum } from "@/data/courses";

const PAYMENTS = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

export const metadata: Metadata = { title: "Career Paths" };

export default function CareerPathsPage() {
  return (
    <>
      <SiteHeader active="/career-paths" />
      <main className="mx-auto max-w-6xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold"><T hi="Apni pasand se career path chuno" en="Choose a career path you will enjoy" /></h1>
        <p className="mt-2 max-w-3xl text-ink-2">
          <T
            hi="Har path mein 3-4 courses sahi order mein. Career Path plan: 12 mahine + 3 free ke liye ₹1,999 + GST (MRP ₹9,996), saare courses pass karne pe bonus Career Path Certificate."
            en="Each path has 3-4 courses in the right order. Career Path plan: ₹1,999 + GST for 12 months + 3 free (MRP ₹9,996), with a bonus Career Path Certificate when you pass all courses."
          />
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {CAREER_PATHS.map((p) => (
            <section key={p.slug} id={p.slug} className="card scroll-mt-4 p-6">
              <div className="text-sm font-semibold text-coral-text"><T hi="Agar pasand hai:" en="If you like:" /> {p.interest}</div>
              <h2 className="mt-1 font-display text-xl font-bold">{p.name}</h2>
              <ol className="mt-3 space-y-2">
                {p.courseNums.map((n, i) => {
                  const c = byNum(n);
                  return (
                    <li key={n} className="flex items-center gap-3 text-sm">
                      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-coral-tint text-xs font-bold text-coral-text">{i + 1}</span>
                      <Link href={`/courses/${c.slug}`} className="hover:underline">{c.title}</Link>
                      <span className="ml-auto text-xs text-ink-3">{c.weeks} <T hi="hafte" en="weeks" /></span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-3 text-sm text-ink-2">Roles: {p.roles}</p>
              {PAYMENTS && (
                <Link href={`/checkout?plan=path&path=${p.slug}&d=12m`} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">
                  <T hi="Yeh path lo" en="Get this path" />
                </Link>
              )}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
