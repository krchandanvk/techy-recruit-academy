import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { CopyLink } from "@/components/CopyLink";
import { COMPANY } from "@/lib/company";
import { AFFILIATE, AFFILIATE_TYPES } from "@/lib/affiliates";
import { fmtDate } from "@/lib/dates";
import { inr } from "@/lib/pricing";
import { STUDENT_NAV } from "../nav";
import { applyAffiliate, savePayout } from "./actions";

export const metadata: Metadata = { title: "Refer & earn", robots: { index: false } };
const field = "mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";

const ERR: Record<string, string> = {
  fields: "Mobile number, aap kaun ho, promote kaise karoge (kam se kam 10 akshar) aur niyam maanna zaroori hai.",
  url: "Profile link https:// se shuru hona chahiye.",
  upi: "UPI ID sahi format mein likho, jaise naam@okaxis.",
};

export default async function AffiliateDashboard({ searchParams }: { searchParams: Promise<{ applied?: string; saved?: string; error?: string }> }) {
  const user = await requireUser("/dashboard/affiliate");
  const { applied, saved, error } = await searchParams;
  const aff = await prisma.affiliate.findUnique({
    where: { userId: user.id },
    include: { commissions: { orderBy: { createdAt: "desc" }, include: { order: { include: { plan: true } } } } },
  });

  const shell = (children: React.ReactNode) => (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/affiliate" title="Refer & earn"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      {error && <p role="alert" className="mb-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">{ERR[error] ?? "Kuch galat hua, dobara koshish karo."}</p>}
      {children}
    </AppShell>
  );

  // Not applied yet, or rejected and re-applying.
  if (!aff || aff.status === "REJECTED") {
    return shell(
      <>
        <div className="card max-w-2xl p-6">
          <h2 className="font-display text-xl font-bold">Affiliate bano, har successful referral pe {AFFILIATE.rate}% kamao</h2>
          <p className="mt-1 text-sm text-ink-2">
            Approval ke baad aapko apna referral link milega. Uss link se (ya checkout pe aapka code daal ke) jo bhi course kharidega, uske GST ke bina wale amount ka {AFFILIATE.rate}% aapka.{" "}
            <Link href="/affiliate" className="text-coral-text underline">Poore niyam padho</Link>
          </p>
          {aff?.status === "REJECTED" && (
            <p className="mt-3 rounded-xl bg-page px-4 py-3 text-sm">Pichhli application approve nahi hui{aff.reviewNote ? `: ${aff.reviewNote}` : "."} Aap details sudhaar ke dobara apply kar sakte ho.</p>
          )}
        </div>
        <form action={applyAffiliate} className="card mt-4 grid max-w-2xl gap-4 p-6 sm:grid-cols-2">
          <label className="text-sm font-semibold">Pura naam
            <input name="name" defaultValue={aff?.name ?? user.name} required maxLength={80} className={field} />
          </label>
          <label className="text-sm font-semibold">Mobile
            <input name="mobile" type="tel" required defaultValue={aff?.contact ?? user.mobile ?? ""} placeholder="+91" className={field} />
          </label>
          <label className="text-sm font-semibold">Aap kaun ho
            <select name="type" defaultValue={aff?.type ?? "student"} className={field}>
              {Object.entries(AFFILIATE_TYPES).map(([v, t]) => <option key={v} value={v}>{t.hi}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">Audience size (lagbhag)
            <input name="audience" defaultValue={aff?.audience ?? ""} placeholder="jaise 2,000 LinkedIn followers / 60 students" className={field} />
          </label>
          <label className="text-sm font-semibold sm:col-span-2">Aap kaise promote karoge?
            <textarea name="promoteVia" required minLength={10} maxLength={600} rows={3} defaultValue={aff?.promoteVia ?? ""}
              placeholder="jaise: apne YouTube channel pe, college WhatsApp groups mein, apni coaching class ke students ko" className={field} />
          </label>
          <label className="text-sm font-semibold sm:col-span-2">Profile / channel link (optional)
            <input name="profileUrl" type="url" defaultValue={aff?.profileUrl ?? ""} placeholder="https://www.linkedin.com/in/..." className={field} />
          </label>
          <label className="flex items-start gap-3 text-sm sm:col-span-2">
            <input type="checkbox" name="agree" required className="mt-1 h-4 w-4" />
            <span>Maine <Link href="/affiliate" target="_blank" className="text-coral-text underline">affiliate program ke niyam</Link> padhe hain. Main spam, jhoothe vaade (jaise job guarantee) ya brand ke naam se ads nahi karunga/karungi.</span>
          </label>
          <div className="sm:col-span-2">
            <SubmitButton className="min-h-12 rounded-xl bg-coral-dark px-6 font-bold text-white">Application bhejo</SubmitButton>
          </div>
        </form>
      </>,
    );
  }

  if (aff.status === "PENDING") {
    return shell(
      <div className="card max-w-2xl p-6">
        {applied && <p role="status" className="mb-3 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Application mil gayi, shukriya!</p>}
        <h2 className="font-display text-xl font-bold">Aapki application review mein hai</h2>
        <p className="mt-1 text-sm text-ink-2">Hamari team 2-3 working days mein review karegi. Approve hote hi isi page pe aapka referral link aur earnings dikhengi.</p>
        <p className="mt-3 text-xs text-ink-3">Apply kiya: {fmtDate(aff.createdAt)}</p>
      </div>,
    );
  }

  if (aff.status === "SUSPENDED" || !aff.code) {
    return shell(
      <div className="card max-w-2xl p-6">
        <h2 className="font-display text-xl font-bold">Affiliate account abhi band hai</h2>
        <p className="mt-1 text-sm text-ink-2">{aff.reviewNote ?? "Zyada jaankari ke liye humse sampark karo."} Email: {COMPANY.email}</p>
      </div>,
    );
  }

  // Approved.
  const commissions = aff.commissions;
  type C = (typeof commissions)[number];
  const link = `${COMPANY.academyUrl}/?ref=${aff.code}`;
  const now = Date.now();
  const holdMs = AFFILIATE.holdDays * 86400000;
  const label = (c: C) =>
    c.status === "PAID" ? "Paid" : c.status === "VOID" ? "Cancelled" : c.status === "APPROVED" || now - c.createdAt.getTime() >= holdMs ? "Payable" : "Hold";
  const sum = (f: (c: C) => boolean) => commissions.filter(f).reduce((n, c) => n + c.amount, 0);
  const live = aff.commissions.filter((c) => c.status !== "VOID");
  const stats = [
    { k: "Successful referrals", v: String(live.length) },
    { k: "Kul kamai", v: inr(sum((c) => c.status !== "VOID"), 2) },
    { k: `Hold (${AFFILIATE.holdDays} din)`, v: inr(sum((c) => label(c) === "Hold"), 2) },
    { k: "Payable", v: inr(sum((c) => label(c) === "Payable"), 2) },
    { k: "Paid", v: inr(sum((c) => c.status === "PAID"), 2) },
  ];

  return shell(
    <>
      {saved && <p role="status" className="mb-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Payout details save ho gaye.</p>}
      <section className="card p-6">
        <h2 className="font-display text-lg font-bold">Aapka referral link</h2>
        <div className="mt-3"><CopyLink value={link} /></div>
        <p className="mt-2 text-sm text-ink-2">
          Code: <strong className="font-mono">{aff.code}</strong> · Kisi bhi page ke link ke aakhir mein <span className="font-mono">?ref={aff.code}</span> laga sakte ho (jaise course page). Buyer checkout pe ye code &ldquo;Coupon ya referral code&rdquo; mein bhi daal sakta hai.
        </p>
      </section>

      <section className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.k} className="card p-4">
            <p className="text-xs text-ink-3">{s.k}</p>
            <p className="mt-1 font-display text-xl font-bold tabular-nums">{s.v}</p>
          </div>
        ))}
      </section>

      <section className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="text-xs text-ink-3"><tr><th className="p-3">Date</th><th className="p-3">Plan</th><th className="p-3 text-right">Order (GST ke bina)</th><th className="p-3 text-right">Commission</th><th className="p-3">Status</th><th className="p-3">Payout reference</th></tr></thead>
          <tbody>
            {aff.commissions.map((c) => (
              <tr key={c.id} className="border-t border-slate-100">
                <td className="p-3">{fmtDate(c.createdAt)}</td>
                <td className="p-3">{c.order.plan.name}</td>
                <td className="p-3 text-right tabular-nums">{inr(c.base, 2)}</td>
                <td className="p-3 text-right font-semibold tabular-nums">{inr(c.amount, 2)}</td>
                <td className="p-3">{label(c)}{c.status === "PAID" && c.paidAt ? ` · ${fmtDate(c.paidAt)}` : ""}</td><td className="p-3 font-mono text-xs">{c.payoutRef ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {aff.commissions.length === 0 && <p className="p-5 text-sm text-ink-2">Abhi koi referral nahi. Apna link share karo: LinkedIn post, WhatsApp groups, YouTube description.</p>}
      </section>

      <form action={savePayout} className="card mt-4 grid max-w-2xl gap-3 p-6">
        <h2 className="font-display text-lg font-bold">Payout details</h2>
        <p className="text-sm text-ink-2">Payable balance ₹{AFFILIATE.minPayout} ya zyada hone pe har mahine payout. Income Tax ke niyam ke hisaab se TDS kat sakta hai; zaroorat padne pe team PAN maangegi.</p>
        <label className="text-sm font-semibold">UPI ID
          <input name="upiId" defaultValue={aff.upiId ?? ""} placeholder="naam@okaxis" className={field} />
        </label>
        <div><SubmitButton className="min-h-11 rounded-xl bg-navy px-5 text-sm font-bold text-white">Save karo</SubmitButton></div>
      </form>
    </>,
  );
}
