import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell, StatCard } from "@/components/AppShell";
import { byNum, getCategory } from "@/data/courses";
import { STUDENT_NAV } from "./nav";

export const metadata: Metadata = { title: "My dashboard", robots: { index: false } };

const fmt = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ denied?: string; paid?: string }> }) {
  const user = await requireUser("/dashboard");
  const { denied, paid } = await searchParams;
  const now = new Date();

  const [entitlements, certificates] = await Promise.all([
    prisma.entitlement.findMany({ where: { userId: user.id }, orderBy: { expiryAt: "desc" } }),
    prisma.certificate.count({ where: { userId: user.id, status: "valid" } }),
  ]);
  const active = entitlements.filter((e) => e.status === "ACTIVE" && e.expiryAt > now);
  const expired = entitlements.filter((e) => !(e.status === "ACTIVE" && e.expiryAt > now));

  return (
    <AppShell
      user={user}
      nav={STUDENT_NAV}
      active="/dashboard"
      title={`Namaste, ${user.name.split(" ")[0]}`}
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}
    >
      {paid && (
        <p role="status" className="mb-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">
          Payment ho gaya! Aapka course neeche unlock ho gaya hai. GST invoice email pe aayega.
        </p>
      )}
      {denied && (
        <p role="alert" className="mb-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">
          Us page ka access aapke account ke paas nahi hai.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active courses" value={active.length} />
        <StatCard label="Certificates" value={certificates} />
        <StatCard label="Expired / locked" value={expired.length} hint="Renew karke wapas unlock karo" />
      </div>

      <h2 className="mt-8 font-display text-lg font-bold">My courses</h2>
      {active.length === 0 ? (
        <div className="card mt-3 p-6">
          <p className="font-semibold">Abhi koi course active nahi hai.</p>
          <p className="mt-1 text-sm text-ink-2">
            Course khareedte hi woh yahan turant unlock ho jayega. Har plan mein free certificate milta hai.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/courses" className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 font-bold text-white no-underline">
              Courses dekho
            </Link>
            <Link href="/pricing" className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-white px-4 font-semibold text-navy no-underline">
              Pricing
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {active.map((e) => {
            const c = byNum(e.courseNum);
            const cat = c ? getCategory(c.category) : undefined;
            return (
              <div key={e.id} className="card p-5">
                {cat && <span className="text-xs font-semibold" style={{ color: cat.text }}>{cat.name}</span>}
                <h3 className="mt-1 font-display text-lg font-bold">{c?.title ?? `Course ${e.courseNum}`}</h3>
                <p className="mt-1 text-sm text-ink-2">Access {fmt(e.expiryAt)} tak</p>
                <p className="mt-3 text-xs text-ink-3">Lessons Phase 3 (learning player) ke saath yahan khulenge.</p>
              </div>
            );
          })}
        </div>
      )}

      {expired.length > 0 && (
        <>
          <h2 className="mt-8 font-display text-lg font-bold">Expired / locked</h2>
          <ul className="card mt-3 divide-y divide-slate-100">
            {expired.map((e) => (
              <li key={e.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                <span>{byNum(e.courseNum)?.title ?? `Course ${e.courseNum}`}</span>
                <span className="text-ink-3">{e.status === "ACTIVE" ? `Expired ${fmt(e.expiryAt)}` : e.status}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </AppShell>
  );
}
