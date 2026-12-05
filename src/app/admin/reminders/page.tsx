import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES, MANAGER_ROLES } from "@/lib/auth";
import { AppShell, StatCard } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { fmtDateTime } from "@/lib/dates";
import { planReminders, renderReminder, EXPIRY_DAYS, INACTIVE_DAYS } from "@/lib/reminders";
import { emailEnabled } from "@/lib/email";
import { ADMIN_NAV } from "../nav";
import { sendRemindersNow } from "./actions";

export const metadata: Metadata = { title: "Reminders | Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

const KIND: Record<string, string> = { expiry: "Expiry", inactive: "Inactivity", daily: "Daily study" };

export default async function AdminReminders({ searchParams }: { searchParams: Promise<{ sent?: string; failed?: string }> }) {
  const user = await requireRole(STAFF_ROLES, "/admin/reminders");
  const { sent, failed } = await searchParams;
  const canSend = MANAGER_ROLES.includes(user.role);
  const since = new Date(Date.now() - 7 * 86_400_000);

  const [plan, recent, week, optedOut] = await Promise.all([
    planReminders(new Date()),
    prisma.reminderLog.findMany({ orderBy: { sentAt: "desc" }, take: 30, include: { user: { select: { email: true } } } }),
    prisma.reminderLog.groupBy({ by: ["kind"], where: { sentAt: { gte: since } }, _count: true }),
    prisma.user.count({ where: { emailReminders: false } }),
  ]);
  const weekCount = (k: string) => week.find((w) => w.kind === k)?._count ?? 0;
  const sample = plan[0] ? renderReminder(plan[0]) : null;

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/reminders" title="Reminder emails" extraLink={{ href: "/dashboard", label: "Student view" }}>
      <p className="text-sm text-ink-2">
        Roz subah 9 baje (India time) apne aap jaate hain. Expiry: {EXPIRY_DAYS.join(", ")} din pehle. Padhai na hone pe: {INACTIVE_DAYS.join(", ")} din baad.
        Daily study reminder sirf unko jinhone profile mein time chuna hai. Ek learner ko ek din mein ek hi reminder.
      </p>
      {!emailEnabled() && <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]">Is environment mein SMTP set nahi hai, isliye email nahi jayenge (sirf preview).</p>}
      {sent !== undefined && <p className="mt-3 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">{sent} email bheje gaye{Number(failed) ? `, ${failed} fail hue` : ""}.</p>}

      <div className="mt-5 grid gap-4 sm:grid-cols-4">
        <StatCard label="Aaj jaane wale" value={String(plan.length)} />
        <StatCard label="7 din: expiry" value={String(weekCount("expiry"))} />
        <StatCard label="7 din: inactivity + daily" value={String(weekCount("inactive") + weekCount("daily"))} />
        <StatCard label="Reminders band kiye" value={String(optedOut)} />
      </div>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold">Aaj kisko kya jayega</h2>
          {canSend && plan.length > 0 && (
            <form action={sendRemindersNow}>
              <SubmitButton className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-5 font-bold text-white">Abhi bhejo ({plan.length})</SubmitButton>
            </form>
          )}
        </div>
        {plan.length === 0 ? (
          <p className="mt-3 text-sm text-ink-2">Aaj koi reminder banta nahi hai.</p>
        ) : (
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-ink-3"><tr><th className="py-2">Learner</th><th>Type</th><th>Course</th></tr></thead>
            <tbody>
              {plan.slice(0, 50).map((r) => (
                <tr key={r.userId} className="border-t border-slate-100">
                  <td className="py-2">{r.email}</td>
                  <td>{KIND[r.kind]}{r.kind === "inactive" ? ` (${r.idleDays} din)` : ""}{r.kind === "expiry" ? ` (${r.courses.map((c) => c.daysLeft).join(", ")} din)` : ""}</td>
                  <td>{r.courses.map((c) => c.title).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {sample && (
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer font-semibold">Pehle email ka preview</summary>
            <div className="mt-2 rounded-xl bg-slate-50 p-4">
              <p className="font-bold">{sample.subject}</p>
              <p className="mt-2 font-semibold">{sample.body.heading}</p>
              {sample.body.lines.map((l, i) => <p key={i} className="mt-1">{l}</p>)}
              <p className="mt-2 text-coral-text">[{sample.body.cta.label}]</p>
            </div>
          </details>
        )}
      </section>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="font-display text-lg font-bold">Haal hi mein bheje gaye</h2>
        {recent.length === 0 ? <p className="mt-3 text-sm text-ink-2">Abhi tak koi nahi.</p> : (
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-ink-3"><tr><th className="py-2">Kab</th><th>Learner</th><th>Type</th></tr></thead>
            <tbody>
              {recent.map((l) => (
                <tr key={l.id} className="border-t border-slate-100"><td className="py-2">{fmtDateTime(l.sentAt)}</td><td>{l.user.email}</td><td>{KIND[l.kind] ?? l.kind}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </AppShell>
  );
}
