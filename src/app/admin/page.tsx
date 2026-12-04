import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { AppShell, StatCard } from "@/components/AppShell";
import { inr } from "@/lib/pricing";
import { ADMIN_NAV } from "./nav";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminHome() {
  const user = await requireRole(STAFF_ROLES, "/admin");
  const now = new Date();
  const [students, published, drafts, lessons, activeAccess, paid, recentUsers] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.course.count({ where: { status: "PUBLISHED" } }),
    prisma.course.count({ where: { status: "DRAFT" } }),
    prisma.lesson.count(),
    // distinct student + course pairs (stacked renewals are extra rows)
    prisma.entitlement.groupBy({ by: ["userId", "courseNum"], where: { status: "ACTIVE", expiryAt: { gt: now } } }).then((g) => g.length),
    prisma.order.aggregate({ where: { status: "PAID" }, _count: true, _sum: { total: true } }),
    prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin" title="Admin dashboard"
      extraLink={{ href: "/dashboard", label: "Student view" }}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Students" value={students} />
        <StatCard label="Active course access" value={activeAccess} />
        <StatCard label="Paid orders" value={paid._count} hint={`Revenue ${inr(Math.round(paid._sum.total ?? 0))} (GST ke saath)`} />
        <StatCard label="Courses" value={`${published} / ${published + drafts}`} hint={`${published} published, ${drafts} draft, ${lessons} lessons`} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Naye users</h2>
            <Link href="/admin/students" className="text-sm font-semibold text-coral-text">Sab dekho</Link>
          </div>
          {recentUsers.length === 0 ? (
            <p className="mt-3 text-sm text-ink-2">Abhi koi user nahi.</p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100 text-sm">
              {recentUsers.map((u) => (
                <li key={u.id} className="flex items-center justify-between gap-3 py-2">
                  <span className="min-w-0 truncate"><strong>{u.name}</strong> <span className="text-ink-3">{u.email}</span></span>
                  <span className="shrink-0 text-xs text-ink-3">{u.role.replace("_", " ")}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="card p-5">
          <h2 className="font-display text-lg font-bold">Launch checklist</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            <li>✅ Database, 50 courses aur 10 plans ready</li>
            <li>✅ Student login aur admin panel</li>
            <li>⏳ Phase 1 ke 6 courses ka content (modules aur lessons) bharna</li>
            <li>⏳ Razorpay payments aur auto access (Phase 2)</li>
            <li>⏳ Vercel Pro plan, payments live karne se pehle</li>
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
