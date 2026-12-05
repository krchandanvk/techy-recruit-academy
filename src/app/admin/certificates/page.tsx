import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES, MANAGER_ROLES } from "@/lib/auth";
import { AppShell, StatCard } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { byNum, CAREER_PATHS } from "@/data/courses";
import { fmtDate } from "@/lib/dates";
import { ADMIN_NAV } from "../nav";
import { revokeCertificate } from "./actions";

export const metadata: Metadata = { title: "Certificates | Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminCertificates({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string; q?: string }> }) {
  const user = await requireRole(STAFF_ROLES, "/admin/certificates");
  const { saved, error, q } = await searchParams;
  const term = (q ?? "").trim();
  const canRevoke = MANAGER_ROLES.includes(user.role);

  const [certs, attempts, total, passed] = await Promise.all([
    prisma.certificate.findMany({
      where: term ? { OR: [{ id: { contains: term.toUpperCase() } }, { name: { contains: term, mode: "insensitive" } }, { user: { email: { contains: term, mode: "insensitive" } } }] } : {},
      orderBy: { issuedAt: "desc" },
      take: 100,
      include: { user: { select: { email: true } } },
    }),
    prisma.testAttempt.findMany({ where: { submittedAt: { not: null } }, orderBy: { submittedAt: "desc" }, take: 30, include: { user: { select: { name: true, email: true } } } }),
    prisma.testAttempt.count({ where: { submittedAt: { not: null } } }),
    prisma.testAttempt.count({ where: { passed: true } }),
  ]);
  const title = (c: (typeof certs)[number]) =>
    c.type === "CAREER_PATH" ? `${CAREER_PATHS.find((p) => p.slug === c.pathSlug)?.name ?? "Career"} path` : `#${c.courseNum} ${byNum(c.courseNum!)?.title ?? ""}`;

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/certificates" title="Certificates" extraLink={{ href: "/dashboard", label: "Student view" }}>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Certificates issued" value={String(certs.filter((c) => c.status === "valid").length)} />
        <StatCard label="Final test attempts" value={String(total)} />
        <StatCard label="Pass rate" value={total ? `${Math.round((passed / total) * 100)}%` : "–"} />
      </div>
      {saved && <p role="status" className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Certificate revoke ho gaya.</p>}
      {error && <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">{error === "reason" ? "Revoke ka reason likho (kam se kam 5 akshar)." : "Certificate nahi mila."}</p>}

      <form className="mt-6 flex max-w-xl gap-2">
        <input name="q" defaultValue={term} placeholder="ID, naam ya email" className="min-h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm" />
        <button className="min-h-10 rounded-lg bg-navy px-4 text-sm font-bold text-white">Search</button>
      </form>

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-page text-left text-xs text-ink-3">
            <tr><th className="px-4 py-3">ID</th><th className="px-4 py-3">Learner</th><th className="px-4 py-3">Course / Career Course</th><th className="px-4 py-3">Score</th><th className="px-4 py-3">Issued</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody>
            {certs.length === 0 && <tr><td colSpan={6} className="px-4 py-6 text-ink-2">Abhi koi certificate nahi.</td></tr>}
            {certs.map((c) => (
              <tr key={c.id} className="border-t border-slate-100 align-top">
                <td className="px-4 py-3 font-mono"><Link href={`/certificate/${c.id}`} className="text-coral-text hover:underline">{c.id}</Link></td>
                <td className="px-4 py-3">{c.name}<br /><span className="text-xs text-ink-3">{c.user.email}</span></td>
                <td className="px-4 py-3">{title(c)}{c.distinction && <span className="ml-1 text-xs font-semibold text-[#92400E]">Distinction</span>}</td>
                <td className="px-4 py-3">{c.score}%</td>
                <td className="px-4 py-3">{fmtDate(c.issuedAt)}</td>
                <td className="px-4 py-3">
                  {c.status === "valid" ? (
                    canRevoke ? (
                      <form action={revokeCertificate} className="flex gap-1">
                        <input type="hidden" name="id" value={c.id} />
                        <input name="reason" required minLength={5} placeholder="Revoke reason" className="min-h-9 w-36 rounded-lg border border-slate-200 px-2 text-xs" />
                        <SubmitButton className="min-h-9 rounded-lg border border-[#FCA5A5] px-3 text-xs font-semibold text-[#991B1B]">Revoke</SubmitButton>
                      </form>
                    ) : <span className="text-xs font-semibold text-[#166534]">Valid</span>
                  ) : (
                    <span className="text-xs font-semibold text-[#991B1B]" title={c.revokedNote ?? ""}>Revoked</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 font-display text-lg font-bold">Recent final test attempts</h2>
      <div className="card mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-page text-left text-xs text-ink-3">
            <tr><th className="px-4 py-3">Learner</th><th className="px-4 py-3">Course</th><th className="px-4 py-3">Score</th><th className="px-4 py-3">Tab switches</th><th className="px-4 py-3">Submitted</th></tr>
          </thead>
          <tbody>
            {attempts.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-ink-2">Abhi koi attempt nahi.</td></tr>}
            {attempts.map((a) => (
              <tr key={a.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{a.user.name ?? a.user.email}</td>
                <td className="px-4 py-3">#{a.courseNum} {byNum(a.courseNum)?.title}</td>
                <td className={`px-4 py-3 font-semibold ${a.passed ? "text-[#166534]" : "text-ink-2"}`}>{a.scorePercent}%</td>
                <td className={`px-4 py-3 ${a.blurCount >= 5 ? "font-bold text-[#991B1B]" : ""}`}>{a.blurCount}</td>
                <td className="px-4 py-3">{a.submittedAt ? fmtDate(a.submittedAt) : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">5 ya zyada tab switch laal mein dikhte hain; zarurat ho toh certificate review karke revoke kar sakte ho.</p>
    </AppShell>
  );
}
