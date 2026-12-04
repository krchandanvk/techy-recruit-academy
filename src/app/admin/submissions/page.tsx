import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { fmtDateTime } from "@/lib/dates";
import { ADMIN_NAV } from "../nav";
import { reviewSubmission } from "./actions";

export const metadata: Metadata = { title: "Projects review | Admin", robots: { index: false } };

const FILTERS = [
  { v: "submitted", label: "Review baaki" },
  { v: "redo", label: "Dobara karna" },
  { v: "approved", label: "Approved" },
  { v: "all", label: "Sab" },
];
const BADGE: Record<string, string> = { submitted: "bg-[#FEF3C7] text-[#92400E]", redo: "bg-coral-tint text-coral-text", approved: "bg-[#DCFCE7] text-[#166534]" };

export default async function Submissions({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const user = await requireRole(STAFF_ROLES, "/admin/submissions");
  const { status = "submitted" } = await searchParams;
  const where = status === "all" ? {} : { status };
  const [subs, pending] = await Promise.all([
    prisma.submission.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      take: 100,
      include: { user: { select: { name: true, email: true } }, lesson: { select: { title: true, module: { select: { course: { select: { title: true, num: true } } } } } } },
    }),
    prisma.submission.count({ where: { status: "submitted" } }),
  ]);

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/submissions" title="Projects review" extraLink={{ href: "/dashboard", label: "Student view" }}>
      <p className="text-sm text-ink-2">Students ke task / project submissions. Approve karo ya feedback ke saath "dobara karo" bhejo. Certificate test ke liye kam se kam 1 project chahiye.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f.v} href={`/admin/submissions?status=${f.v}`}
            className={`inline-flex min-h-10 items-center rounded-xl px-4 text-sm font-semibold no-underline ${status === f.v ? "bg-navy text-white" : "border border-slate-200 bg-white text-navy"}`}>
            {f.label}{f.v === "submitted" && pending > 0 ? ` (${pending})` : ""}
          </Link>
        ))}
      </div>

      {subs.length === 0 ? (
        <p className="card mt-4 p-6 text-sm text-ink-2">Is list mein koi submission nahi hai.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {subs.map((s) => (
            <li key={s.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{s.user.name} <span className="text-sm font-normal text-ink-3">{s.user.email}</span></p>
                  <p className="text-sm text-ink-2">#{s.lesson.module.course.num} {s.lesson.module.course.title} · {s.lesson.title}</p>
                  <p className="text-xs text-ink-3">{fmtDateTime(s.updatedAt)}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${BADGE[s.status] ?? ""}`}>{s.status}</span>
              </div>
              {s.link && <p className="mt-3 text-sm"><a href={s.link} target="_blank" rel="noopener noreferrer" className="break-all text-coral-text underline">{s.link}</a></p>}
              {s.text && <p className="mt-2 whitespace-pre-wrap rounded-xl bg-page p-3 text-sm">{s.text}</p>}
              <form action={reviewSubmission} className="mt-3 flex flex-wrap items-end gap-2">
                <input type="hidden" name="id" value={s.id} />
                <label className="min-w-64 flex-1 text-xs font-semibold">Feedback (student ko dikhega)
                  <input name="feedback" defaultValue={s.feedback ?? ""} className="mt-1 min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-navy" />
                </label>
                <SubmitButton name="status" value="approved" className="min-h-10 rounded-lg bg-[#166534] px-4 text-sm font-bold text-white">Approve</SubmitButton>
                <SubmitButton name="status" value="redo" className="min-h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-coral-text">Dobara karo</SubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  );
}
