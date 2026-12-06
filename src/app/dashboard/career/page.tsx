import type { Metadata } from "next";
import Link from "next/link";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { T } from "@/components/T";
import { STUDENT_NAV } from "../nav";
import { careerGuides, CAREER_GROUPS } from "@/lib/career";

export const metadata: Metadata = { title: "Career Kit", robots: { index: false } };

export default async function CareerKitPage() {
  const user = await requireUser("/dashboard/career");
  const guides = careerGuides();
  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/career" title="Career Kit"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      <p className="max-w-3xl text-ink-2">
        <T hi="Pehli naukri ke liye sab kuch ek jagah: kaunse roles hain, kaunsi companies hire karti hain, job kaise dhoondhein, resume aur profile kaise banayein, aur interview kaise crack karein. Har logged-in user ke liye free."
           en="Everything for your first job in one place: which roles exist, which companies hire, how to find jobs, how to build your resume and profiles, and how to crack interviews. Free for every logged-in user." />
      </p>
      {CAREER_GROUPS.map((g) => {
        const list = guides.filter((x) => x.group === g.id);
        if (!list.length) return null;
        return (
          <section key={g.id} className="mt-7">
            <h2 className="font-display text-lg font-bold"><T hi={g.hi} en={g.en} /></h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {list.map((x) => (
                <li key={x.slug}>
                  <Link href={`/dashboard/career/${x.slug}`} className="card block h-full p-4 no-underline hover:border-navy">
                    <span className="block font-semibold text-navy"><T hi={x.title} en={x.titleEn} /></span>
                    <span className="mt-1 block text-sm text-ink-2"><T hi={x.summary} en={x.summaryEn} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </AppShell>
  );
}
