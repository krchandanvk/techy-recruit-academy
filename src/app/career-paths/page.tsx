import type { Metadata } from "next";
import { T } from "@/components/T";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CAREER_PATHS, byNum } from "@/data/courses";
import { Money } from "@/components/Money";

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
            hi={<>Har path mein 3-4 courses sahi order mein. Career Path plan: <Money inr="₹2,396" usd="$29.99" /> (GST shamil, MRP <Money inr="₹5,996" usd="$75" />), 1 saal access, expert career guidance, aur saare courses pass karne pe bonus Career Path Certificate.</>}
            en={<>Each path has 3-4 courses in the right order. Career Path plan: <Money inr="₹2,396" usd="$29.99" /> incl. GST (MRP <Money inr="₹5,996" usd="$75" />), 1 year of access, expert career guidance, and a bonus Career Path Certificate when you pass every course.</>}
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
                <Link href={`/checkout?plan=career_path&path=${p.slug}`} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">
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
