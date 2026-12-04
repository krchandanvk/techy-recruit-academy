import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { ADMIN_NAV } from "../nav";
import { fmtDate } from "@/lib/dates";

export const metadata: Metadata = { title: "Students | Admin", robots: { index: false } };

export default async function AdminStudents({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const user = await requireRole(STAFF_ROLES, "/admin/students");
  const { q } = await searchParams;
  const now = new Date();
  const users = await prisma.user.findMany({
    where: q ? { OR: [{ email: { contains: q, mode: "insensitive" } }, { name: { contains: q, mode: "insensitive" } }, { mobile: { contains: q } }] } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { entitlements: { where: { status: "ACTIVE", expiryAt: { gt: now } }, select: { id: true } } },
  });

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/students" title="Students"
      extraLink={{ href: "/dashboard", label: "Student view" }}>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Naam, email ya mobile" className="min-h-11 w-72 rounded-xl border border-slate-200 bg-white px-3 text-sm" />
        <button className="min-h-11 rounded-xl bg-navy px-4 text-sm font-semibold text-white">Search</button>
      </form>
      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-xs text-ink-3">
            <tr>
              <th className="p-3">Naam</th><th className="p-3">Email</th><th className="p-3">Mobile</th>
              <th className="p-3">Role</th><th className="p-3">Active courses</th><th className="p-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-slate-100">
                <td className="p-3"><Link href={`/admin/students/${u.id}`} className="font-semibold text-navy hover:text-coral-text">{u.name}</Link></td>
                <td className="p-3 text-ink-2">{u.email}</td>
                <td className="p-3 text-ink-2">{u.mobile ?? "—"}</td>
                <td className="p-3 text-xs">{u.role.replace("_", " ")}</td>
                <td className="p-3">{u.entitlements.length}</td>
                <td className="p-3 text-ink-3">{fmtDate(u.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="p-5 text-sm text-ink-2">Koi user nahi mila.</p>}
      </div>
    </AppShell>
  );
}
