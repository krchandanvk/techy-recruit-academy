import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { AFFILIATE, AFFILIATE_TYPES, suggestCode } from "@/lib/affiliates";
import { fmtDate } from "@/lib/dates";
import { inr } from "@/lib/pricing";
import { ADMIN_NAV } from "../nav";
import { payAffiliate, reviewAffiliate, voidCommission, updateAffiliateCommission } from "./actions";

export const metadata: Metadata = { title: "Affiliates | Admin", robots: { index: false } };
const field = "min-h-9 rounded-lg border border-slate-200 bg-white px-2 text-sm";

const ERR: Record<string, string> = {
  code: "Code kam se kam 4 akshar ka ho (A-Z, 0-9).",
  exists: "Ye code pehle se kisi affiliate ya coupon ka hai.",
  ref: "Payout reference (UTR / UPI ref) likho.",
  rate: "Commission rate 1% se 100% ke beech hona chahiye.",
  minimum: `Payout ke liye minimum ₹${AFFILIATE.minPayout} payable balance zaroori hai.`,
};

export default async function AdminAffiliates({ searchParams }: { searchParams: Promise<{ saved?: string; paid?: string; error?: string }> }) {
  const user = await requireRole(MANAGER_ROLES, "/admin/affiliates");
  const { saved, paid, error } = await searchParams;
  const affiliates = await prisma.affiliate.findMany({
    orderBy: { createdAt: "desc" },
    include: { commissions: { orderBy: { createdAt: "desc" }, include: { order: { include: { plan: true, user: { select: { name: true } } } } } } },
  });
  const pending = affiliates.filter((a) => a.status === "PENDING");
  const others = affiliates.filter((a) => a.status !== "PENDING");
  const cutoff = Date.now() - AFFILIATE.holdDays * 86400000;
  const payable = (c: { status: string; createdAt: Date }) => c.status === "APPROVED" || (c.status === "PENDING" && c.createdAt.getTime() <= cutoff);
  const total = (cs: { amount: number }[]) => cs.reduce((n, c) => n + c.amount, 0);
  const allC = affiliates.flatMap((a) => a.commissions);

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/affiliates" title="Affiliates" extraLink={{ href: "/dashboard", label: "Student view" }}>
      <p className="max-w-3xl rounded-xl bg-page px-4 py-3 text-sm text-ink-2">
        Commission = paid order ki GST ke bina wali value ka {AFFILIATE.rate}%. Payment ke {AFFILIATE.holdDays} din baad payable; ₹{AFFILIATE.minPayout}+ balance pe monthly payout.
        Apne code se khud kharidne pe commission nahi banta. Public page: <a href="/affiliate" className="underline">/affiliate</a>
      </p>
      {saved && <p role="status" className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Save ho gaya.</p>}
      {paid && <p role="status" className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">{paid} commission paid mark hue.</p>}
      {error && <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">{ERR[error] ?? "Kuch galat hua."}</p>}

      <section className="mt-4 grid gap-3 sm:grid-cols-4">
        {[
          ["Approved affiliates", String(affiliates.filter((a) => a.status === "APPROVED").length)],
          ["Nayi applications", String(pending.length)],
          ["Referral sales (GST ke bina)", inr(total(allC.filter((c) => c.status !== "VOID").map((c) => ({ amount: c.base }))), 2)],
          ["Payable abhi", inr(total(allC.filter(payable)), 2)],
        ].map(([k, v]) => (
          <div key={k} className="card p-4"><p className="text-xs text-ink-3">{k}</p><p className="mt-1 font-display text-xl font-bold tabular-nums">{v}</p></div>
        ))}
      </section>

      <h2 className="mt-8 font-display text-lg font-bold">Nayi applications ({pending.length})</h2>
      <div className="mt-3 space-y-3">
        {pending.length === 0 && <p className="card p-5 text-sm text-ink-2">Koi nayi application nahi.</p>}
        {pending.map((a) => (
          <div key={a.id} className="card p-5">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-semibold">{a.name} <span className="text-xs font-normal text-ink-3">· {AFFILIATE_TYPES[a.type as keyof typeof AFFILIATE_TYPES]?.en ?? a.type} · {fmtDate(a.createdAt)}</span></p>
                <p className="text-sm text-ink-2">{a.email} · {a.contact}{a.audience ? ` · Audience: ${a.audience}` : ""}</p>
                {a.profileUrl && <a href={a.profileUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-coral-text underline">{a.profileUrl}</a>}
              </div>
            </div>
            <p className="mt-2 rounded-lg bg-page px-3 py-2 text-sm">{a.promoteVia}</p>
            <form action={reviewAffiliate} className="mt-3 flex flex-wrap items-end gap-2">
              <input type="hidden" name="id" value={a.id} />
              <label className="text-xs font-semibold">Referral code<br /><input name="code" defaultValue={suggestCode(a.name)} className={`${field} w-36 font-mono uppercase`} /></label>
              <label className="flex-1 text-xs font-semibold">Note (reject pe user ko dikhega)<br /><input name="note" className={`${field} w-full`} /></label>
              <SubmitButton name="decision" value="approve" className="min-h-9 rounded-lg bg-[#166534] px-4 text-xs font-bold text-white">Approve</SubmitButton>
              <SubmitButton name="decision" value="reject" className="min-h-9 rounded-lg border border-slate-200 px-4 text-xs font-semibold">Reject</SubmitButton>
            </form>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-display text-lg font-bold">Affiliates</h2>
      <div className="mt-3 space-y-3">
        {others.length === 0 && <p className="card p-5 text-sm text-ink-2">Abhi koi affiliate nahi.</p>}
        {others.map((a) => {
          const live = a.commissions.filter((c) => c.status !== "VOID");
          const due = a.commissions.filter(payable);
          return (
            <details key={a.id} className="card p-5">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">{a.name} <span className="font-mono text-sm text-ink-2">{a.code ?? "—"}</span> <span className="ml-1 rounded-full bg-page px-2 py-0.5 text-xs">{a.status}</span></span>
                <span className="text-sm tabular-nums text-ink-2">{live.length} sales · earned {inr(total(live), 2)} · payable <strong>{inr(total(due), 2)}</strong> · UPI {a.upiId ?? "—"}</span>
              </summary>
              <p className="mt-2 text-sm text-ink-2">{a.email} · {a.contact}{a.reviewNote ? ` · Note: ${a.reviewNote}` : ""}</p>
              <form action={updateAffiliateCommission} className="mt-3 flex flex-wrap items-end gap-2">
                <input type="hidden" name="id" value={a.id} />
                <label className="text-xs font-semibold">Commission rate (%)<br /><input name="commissionValue" type="number" min="1" max="100" required defaultValue={a.commissionValue} className={`${field} w-24`} /></label>
                <SubmitButton className="min-h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold">Update rate</SubmitButton>
              </form>

              <div className="mt-3 flex flex-wrap gap-3">
                {due.length > 0 && (
                  <form action={payAffiliate} className="flex flex-wrap items-end gap-2">
                    <input type="hidden" name="id" value={a.id} />
                    <label className="text-xs font-semibold">Payout ref (UTR)<br /><input name="payoutRef" required className={`${field} w-44`} /></label>
                    <SubmitButton className="min-h-9 rounded-lg bg-navy px-4 text-xs font-bold text-white">{inr(total(due), 2)} paid mark karo</SubmitButton>
                  </form>
                )}
                <form action={reviewAffiliate} className="flex flex-wrap items-end gap-2">
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="code" value={a.code ?? ""} />
                  {a.status === "APPROVED" ? (
                    <><label className="text-xs font-semibold">Reason<br /><input name="note" className={`${field} w-44`} /></label>
                      <SubmitButton name="decision" value="suspend" className="min-h-9 rounded-lg border border-slate-200 px-4 text-xs font-semibold">Suspend</SubmitButton></>
                  ) : a.status === "SUSPENDED" ? (
                    <SubmitButton name="decision" value="reactivate" className="min-h-9 rounded-lg border border-slate-200 px-4 text-xs font-semibold">Reactivate</SubmitButton>
                  ) : null}
                </form>
              </div>

              {a.commissions.length > 0 && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="text-xs text-ink-3"><tr><th className="p-2">Date</th><th className="p-2">Buyer</th><th className="p-2">Plan</th><th className="p-2 text-right">Base</th><th className="p-2 text-right">Commission</th><th className="p-2">Status</th><th className="p-2" /></tr></thead>
                    <tbody>
                      {a.commissions.map((c) => (
                        <tr key={c.id} className="border-t border-slate-100">
                          <td className="p-2">{fmtDate(c.createdAt)}</td>
                          <td className="p-2">{c.order.user.name}</td>
                          <td className="p-2">{c.order.plan.name}</td>
                          <td className="p-2 text-right tabular-nums">{inr(c.base, 2)}</td>
                          <td className="p-2 text-right tabular-nums">{inr(c.amount, 2)}</td>
                          <td className="p-2 text-xs">{c.status === "PENDING" ? (payable(c) ? "PAYABLE" : "HOLD") : c.status}{c.payoutRef ? ` · ${c.payoutRef}` : ""}</td>
                          <td className="p-2 text-right">
                            {c.status !== "PAID" && c.status !== "VOID" && (
                              <form action={voidCommission}><input type="hidden" name="id" value={c.id} />
                                <SubmitButton className="min-h-8 rounded-lg border border-slate-200 px-2 text-xs">Cancel</SubmitButton></form>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </details>
          );
        })}
      </div>
    </AppShell>
  );
}
