import type { Metadata } from "next";
import { T } from "@/components/T";
import { PathsPicker } from "@/components/PathsPicker";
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
        <PathsPicker
          payments={PAYMENTS}
          paths={CAREER_PATHS.map((p) => ({
            slug: p.slug, name: p.name, interest: p.interest, roles: p.roles,
            courses: p.courseNums.map((n) => { const c = byNum(n); return { num: c.num, slug: c.slug, title: c.title, weeks: c.weeks }; }),
          }))}
        />
      </main>
      <SiteFooter />
    </>
  );
}
