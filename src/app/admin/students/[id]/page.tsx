import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES, MANAGER_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { byNum } from "@/data/courses";
import { ADMIN_NAV } from "../../nav";
import { grantAccess, revokeAccess, changeRole } from "../actions";
import { fmtDate } from "@/lib/dates";
import { SubmitButton } from "@/components/SubmitButton";

export const metadata: Metadata = { title: "Student | Admin", robots: { index: false } };
const field = "min-h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm";
const fmt = fmtDate;

export default async function StudentDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const admin = await requireRole(STAFF_ROLES, `/admin/students/${id}`);
  const [student, courses, log] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { entitlements: { orderBy: { startAt: "desc" } }, orders: { orderBy: { createdAt: "desc" }, take: 10 } } }),
    prisma.course.findMany({ orderBy: { num: "asc" }, select: { num: true, title: true } }),
    prisma.auditLog.findMany({ where: { targetUserId: id }, orderBy: { createdAt: "desc" }, take: 10 }),
  ]);
  if (!student) notFound();
  const now = new Date();
  const canManage = MANAGER_ROLES.includes(admin.role);

  return (
    <AppShell user={admin} nav={ADMIN_NAV} active="/admin/students" title={student.name}
      extraLink={{ href: "/dashboard", label: "Student view" }}>
      <Link href="/admin/students" className="text-sm font-semibold text-coral-text">← Saare students</Link>
      <section className="card mt-3 grid gap-2 p-5 text-sm sm:grid-cols-3">
        <p><span className="text-ink-3">Email</span><br />{student.email}</p>
        <p><span className="text-ink-3">Mobile</span><br />{student.mobile ?? "—"}</p>
        <p><span className="text-ink-3">State</span><br />{student.state ?? "—"}</p>
        <p><span className="text-ink-3">Language</span><br />{student.languagePref}</p>
        <p><span className="text-ink-3">Hiring team sharing</span><br />{student.talentPoolOptIn ? "Haan" : "Nahi"}</p>
        <p><span className="text-ink-3">Joined</span><br />{fmt(student.createdAt)}</p>
      </section>

      <h2 className="mt-6 font-display text-lg font-bold">Course access</h2>
      <div className="card mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-xs text-ink-3"><tr><th className="p-3">Course</th><th className="p-3">Source</th><th className="p-3">Expiry</th><th className="p-3">Status</th><th className="p-3" /></tr></thead>
          <tbody>
            {student.entitlements.map((e) => {
              const live = e.status === "ACTIVE" && e.expiryAt > now;
              return (
                <tr key={e.id} className="border-t border-slate-100">
                  <td className="p-3">{byNum(e.courseNum)?.title ?? e.courseNum}</td>
                  <td className="p-3 text-xs">{e.source}</td>
                  <td className="p-3">{fmt(e.expiryAt)}</td>
                  <td className="p-3 text-xs font-semibold">{live ? "ACTIVE" : e.status === "ACTIVE" ? "EXPIRED" : e.status}</td>
                  <td className="p-3 text-right">
                    {live && canManage && (
                      <form action={revokeAccess} className="flex justify-end gap-2">
                        <input type="hidden" name="entitlementId" value={e.id} />
                        <input name="reason" required placeholder="Wajah" className={`${field} w-40`} aria-label="Revoke reason" />
                        <SubmitButton className="min-h-10 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-coral-text">Revoke</SubmitButton>
                      </form>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {student.entitlements.length === 0 && <p className="p-5 text-sm text-ink-2">Koi course access nahi.</p>}
      </div>

      {canManage && (
        <form action={grantAccess} className="card mt-4 flex flex-wrap items-end gap-2 p-5">
          <input type="hidden" name="userId" value={student.id} />
          <label className="text-xs font-semibold">Course
            <select name="courseNum" className={`${field} mt-1 block w-72`}>
              {courses.map((c) => <option key={c.num} value={c.num}>{c.num}. {c.title}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold">Months
            <input name="months" type="number" min="1" max="15" defaultValue="7" className={`${field} mt-1 block w-24`} />
          </label>
          <label className="flex-1 text-xs font-semibold">Wajah (audit log mein jayegi)
            <input name="reason" required placeholder="jaise: scholarship, payment issue fix" className={`${field} mt-1 block w-full`} />
          </label>
          <SubmitButton className="min-h-10 rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">Access do</SubmitButton>
        </form>
      )}

      {admin.role === "SUPER_ADMIN" && admin.id !== student.id && (
        <form action={changeRole} className="card mt-4 flex flex-wrap items-end gap-2 p-5">
          <input type="hidden" name="userId" value={student.id} />
          <label className="text-xs font-semibold">Role
            <select name="role" defaultValue={student.role} className={`${field} mt-1 block`}>
              <option value="STUDENT">Student</option>
              <option value="EDITOR">Editor (content)</option>
              <option value="ADMIN">Admin</option>
              <option value="SUPER_ADMIN">Super Admin</option>
            </select>
          </label>
          <SubmitButton className="min-h-10 rounded-xl bg-navy px-4 text-sm font-semibold text-white">Role badlo</SubmitButton>
        </form>
      )}

      {log.length > 0 && (
        <>
          <h2 className="mt-6 font-display text-lg font-bold">Admin activity</h2>
          <ul className="card mt-3 divide-y divide-slate-100 text-sm">
            {log.map((a) => (
              <li key={a.id} className="flex justify-between gap-3 px-5 py-2">
                <span><strong>{a.action}</strong> · {a.reason}</span>
                <span className="shrink-0 text-xs text-ink-3">{fmt(a.createdAt)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </AppShell>
  );
}
