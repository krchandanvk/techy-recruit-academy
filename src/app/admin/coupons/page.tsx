import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { COUPON_TYPES } from "@/lib/coupons";
import { ADMIN_NAV } from "../nav";
import { createCoupon, toggleCoupon, revokeCoupon } from "./actions";
import { fmtDate } from "@/lib/dates";
import { SubmitButton } from "@/components/SubmitButton";

export const metadata: Metadata = { title: "Coupons | Admin", robots: { index: false } };
const field = "mt-1 block min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm";
function revoked(appliesTo: string) { try { return appliesTo.startsWith("{") && (JSON.parse(appliesTo) as { revoked?: boolean }).revoked === true; } catch { return false; } }

export default async function AdminCoupons({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const user = await requireRole(MANAGER_ROLES, "/admin/coupons");
  const { saved, error } = await searchParams;
  const coupons = await prisma.coupon.findMany({ orderBy: { code: "asc" } });
  const audit = await prisma.auditLog.findMany({ where: { action: { startsWith: "coupon." } }, orderBy: { createdAt: "desc" }, take: 20 });
  const usage = await prisma.order.groupBy({ by: ["couponCode"], where: { status: "PAID", couponCode: { not: null } }, _count: true, _sum: { total: true } });
  const used = new Map(usage.map((u) => [u.couponCode, u]));

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/coupons" title="Coupons" extraLink={{ href: "/dashboard", label: "Student view" }}>
      <p className="max-w-3xl rounded-xl bg-page px-4 py-3 text-sm text-ink-2">
        Promotional coupons are created by admins only. Admin-created percentage coupons can apply any chosen discount from 1% to 100% of the selling price. A 100% percentage coupon or a flat coupon equal to the selling price grants access free; no Razorpay payment is created. Affiliate referral codes are managed separately under Affiliates: they give the buyer 10% off and earn the affiliate 10% commission. Coupon and affiliate discounts do not stack. Extra-month coupons add access time without changing the payment amount.
      </p>
      {saved && <p role="status" className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Coupon ban gaya.</p>}
      {error && <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">{error === "exists" ? "Is naam ka coupon pehle se hai." : error === "targeting" ? "Eligibility, dates ya email targeting sahi bharo." : error === "revoked" ? "Revoked coupon ko dobara activate nahi kar sakte." : "Saari details sahi bharo (percent 100 se zyada nahi)."}</p>}

      <form action={createCoupon} className="card mt-4 grid gap-3 p-5 sm:grid-cols-3 lg:grid-cols-6">
        <label className="text-xs font-semibold lg:col-span-1">Code<input name="code" required placeholder="LAUNCH20" className={`${field} uppercase`} /></label>
        <label className="text-xs font-semibold">Type
          <select name="type" className={field}>{Object.entries(COUPON_TYPES).map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
        </label>
        <label className="text-xs font-semibold">Value (% 1–100 / ₹ / months)<input name="value" type="number" min="1" required className={field} /></label>
        <label className="text-xs font-semibold">Kis plan pe
          <select name="appliesTo" className={field}>
            <option value="all">Saare plans</option>
            <option value="SINGLE">Single course</option>
            <option value="PATH">Career Course</option>
            <option value="PICK_N">Pick Any 10</option>
            <option value="ALL_ACCESS">All-Access</option>
          </select>
        </label>
        <label className="text-xs font-semibold">Total limit<input name="maxUses" type="number" min="1" placeholder="No limit" className={field} /></label>
        <label className="text-xs font-semibold">Per student<input name="perUserLimit" type="number" min="0" defaultValue="1" className={field} /></label>
        <label className="text-xs font-semibold sm:col-span-2">Valid till (optional)<input name="validTill" type="date" className={field} /></label>
        <label className="text-xs font-semibold sm:col-span-2">Starts on (optional)<input name="validFrom" type="date" className={field} /></label>
        <label className="text-xs font-semibold">Student eligibility<select name="eligibility" className={field}><option value="all">All students</option><option value="new">New students only</option><option value="existing">Existing students only</option></select></label>
        <label className="text-xs font-semibold">Minimum cart (₹)<input name="minCart" type="number" min="0" placeholder="No minimum" className={field} /></label>
        <label className="text-xs font-semibold sm:col-span-3">Allowed student emails (comma-separated, optional)<input name="emails" type="text" placeholder="student@example.com, another@example.com" className={field} /></label>
        <label className="text-xs font-semibold sm:col-span-3">Specific course slugs (comma-separated, optional)<input name="courseSlugs" type="text" placeholder="python-for-data-science, sql-for-bi" className={field} /></label>
        <label className="text-xs font-semibold sm:col-span-3">Specific career-path slugs (comma-separated, optional)<input name="pathSlugs" type="text" placeholder="data-analytics, full-stack-development" className={field} /></label>
        <div className="flex items-end sm:col-span-1"><SubmitButton className="min-h-10 w-full rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">Coupon banao</SubmitButton></div>
      </form>

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs text-ink-3"><tr><th className="p-3">Code</th><th className="p-3">Type</th><th className="p-3">Plan</th><th className="p-3">Limit</th><th className="p-3">Valid till</th><th className="p-3">Paid orders</th><th className="p-3">Revenue</th><th className="p-3" /></tr></thead>
          <tbody>
            {coupons.map((c) => {
              const u = used.get(c.code);
              return (
                <tr key={c.id} className={`border-t border-slate-100 ${c.active ? "" : "text-ink-3"}`}>
                  <td className="p-3 font-mono font-semibold">{c.code}<span className="ml-2 text-[10px]">{revoked(c.appliesTo) ? "REVOKED" : c.active ? "ACTIVE" : "PAUSED"}</span></td>
                  <td className="p-3">{COUPON_TYPES[c.type as keyof typeof COUPON_TYPES] ?? c.type}: {c.value}</td>
                  <td className="p-3 text-xs">{c.appliesTo.startsWith("{") ? "Targeted rules" : c.appliesTo}</td>
                  <td className="p-3 text-xs">{c.maxUses ?? "∞"} total · {c.perUserLimit}/student</td>
                  <td className="p-3 text-xs">{c.validTill ? fmtDate(c.validTill) : "—"}</td>
                  <td className="p-3">{u?._count ?? 0}</td>
                  <td className="p-3">₹{Math.round(u?._sum.total ?? 0).toLocaleString("en-IN")}</td>
                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-2">
                      {!revoked(c.appliesTo) && <form action={toggleCoupon}>
                        <input type="hidden" name="id" value={c.id} />
                        <input type="hidden" name="active" value={String(!c.active)} />
                        <SubmitButton className="min-h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold">{c.active ? "Pause" : "Resume"}</SubmitButton>
                      </form>}
                      {!revoked(c.appliesTo) && <form action={revokeCoupon}>
                        <input type="hidden" name="id" value={c.id} />
                        <SubmitButton className="min-h-9 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-700">Revoke</SubmitButton>
                      </form>}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {coupons.length === 0 && <p className="p-5 text-sm text-ink-2">Abhi koi coupon nahi.</p>}
      </div>

      <section className="card mt-6 overflow-x-auto p-4">
        <h2 className="font-display text-base font-bold">Coupon audit history</h2>
        <p className="mt-1 text-xs text-ink-3">Latest 20 create, pause, resume and revoke events.</p>
        <table className="mt-3 w-full min-w-[520px] text-left text-sm">
          <thead className="text-xs text-ink-3"><tr><th className="p-2">Date</th><th className="p-2">Action</th><th className="p-2">Admin ID</th><th className="p-2">Details</th><th className="p-2">Reason</th></tr></thead>
          <tbody>{audit.map((a) => <tr key={a.id} className="border-t border-slate-100"><td className="p-2">{fmtDate(a.createdAt)}</td><td className="p-2">{a.action}</td><td className="p-2 font-mono text-xs">{a.adminId}</td><td className="p-2 font-mono text-xs">{JSON.stringify(a.details ?? {})}</td><td className="p-2 text-xs">{a.reason}</td></tr>)}</tbody>
        </table>
        {audit.length === 0 && <p className="py-3 text-sm text-ink-2">No coupon changes recorded yet.</p>}
      </section>
    </AppShell>
  );
}
