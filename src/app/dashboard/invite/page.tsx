import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { CopyLink } from "@/components/CopyLink";
import { T } from "@/components/T";
import { fmtDate } from "@/lib/dates";
import { COMPANY } from "@/lib/company";
import { REFERRAL, ensureRefCode, extendablePlans } from "@/lib/referrals";
import { STUDENT_NAV } from "../nav";
import { pickReward } from "./actions";

export const metadata: Metadata = { title: "Invite & reward", robots: { index: false } };
export const dynamic = "force-dynamic";

const SITE = COMPANY.academyUrl;

const STATUS: Record<string, { hi: string; en: string; tone: string }> = {
  PENDING: { hi: "Reward chuno", en: "Choose your reward", tone: "bg-[#FEF3C7] text-[#92400E]" },
  DISCOUNT: { hi: "10% off taiyaar: agli kharid pe apne aap", en: "10% off ready: applied at your next checkout", tone: "bg-[#DCFCE7] text-[#166534]" },
  USED: { hi: "10% off use ho gaya", en: "10% off used", tone: "bg-slate-100 text-ink-2" },
  EXTENDED: { hi: "+1 mahina mil gaya", en: "+1 month added", tone: "bg-slate-100 text-ink-2" },
  VOID: { hi: "Radd", en: "Cancelled", tone: "bg-slate-100 text-ink-3" },
};

export default async function InvitePage({ searchParams }: { searchParams: Promise<{ done?: string; error?: string }> }) {
  const user = await requireUser("/dashboard/invite");
  const { done, error } = await searchParams;
  const code = await ensureRefCode(user);
  const link = `${SITE}/?invite=${code}`;
  const rewards = await prisma.referralReward.findMany({ where: { referrerId: user.id }, orderBy: { createdAt: "desc" } });
  const friends = await prisma.user.findMany({ where: { id: { in: rewards.map((r) => r.friendId) } }, select: { id: true, name: true } });
  const friendName = (id: string) => friends.find((f) => f.id === id)?.name.split(" ")[0] ?? "Dost";
  const pending = rewards.filter((r) => r.status === "PENDING");
  const plans = pending.length ? await extendablePlans(user.id) : [];
  const shareText = `Main Techy Recruit Academy se job-ready courses kar raha/rahi hoon (Hinglish + English, certificate ke saath). Tum bhi dekho: ${link}`;

  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/invite" title="Invite & reward"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      {done && (
        <p role="status" className="mb-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">
          {done === "extend"
            ? <T hi="Ho gaya! Aapke plan mein 1 mahina jud gaya." en="Done! 1 month has been added to your plan." />
            : <T hi="Ho gaya! Agli kharid pe checkout mein 10% off apne aap dikhega." en="Done! 10% off will show automatically at your next checkout." />}
        </p>
      )}
      {error && (
        <p role="alert" className="mb-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">
          {error === "no_plan"
            ? <T hi="Extension ke liye ek plan chuno. Agar koi plan nahi dikh raha, toh 10% off chuno." en="Choose a plan to extend. If no plan is listed, choose 10% off." />
            : <T hi="Yeh reward ab available nahi hai. Page refresh karo." en="This reward is no longer available. Please refresh the page." />}
        </p>
      )}

      <section className="card p-6">
        <h2 className="font-display text-xl font-bold"><T hi="Dost ko invite karo, reward pao" en="Invite friends, earn rewards" /></h2>
        <p className="mt-2 text-ink-2">
          <T
            hi="Apna link share karo. Dost is link se (ya checkout pe aapka code daal ke) apna pehla course khareede, toh aapko ek reward milta hai. Aap chunte ho:"
            en="Share your link. When a friend buys their first course through it (or by entering your code at checkout), you earn a reward. You choose:"
          />
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
          <li><T hi={`Agli kharid pe ${REFERRAL.discountPct}% off`} en={`${REFERRAL.discountPct}% off your next purchase`} /></li>
          <li><T hi={`Apne kisi plan pe ${REFERRAL.extendMonths} mahina extra (chal raha ho ya expire ho chuka ho)`} en={`${REFERRAL.extendMonths} extra month on any of your plans (current or expired)`} /></li>
        </ul>
        <div className="mt-4"><CopyLink value={link} label="Copy link" /></div>
        <p className="mt-2 text-sm text-ink-2"><T hi="Aapka invite code: " en="Your invite code: " /><strong className="font-mono">{code}</strong></p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white">
            <T hi="WhatsApp pe bhejo" en="Send on WhatsApp" />
          </a>
          <Link href="/courses" className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold">
            <T hi="Kisi course ka link share karo" en="Share a specific course" />
          </Link>
        </div>
      </section>

      {pending.map((r) => (
        <section key={r.id} className="card mt-4 border-2 border-[#FCD34D] p-6">
          <h3 className="font-display text-lg font-bold">
            <T hi={`${friendName(r.friendId)} ne enroll kiya! Apna reward chuno`} en={`${friendName(r.friendId)} enrolled! Choose your reward`} />
          </h3>
          <p className="mt-1 text-sm text-ink-3">{fmtDate(r.createdAt)}</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <form action={pickReward} className="rounded-2xl bg-page p-4">
              <input type="hidden" name="rewardId" value={r.id} />
              <p className="font-semibold"><T hi={`Agli kharid pe ${REFERRAL.discountPct}% off`} en={`${REFERRAL.discountPct}% off next purchase`} /></p>
              <p className="mt-1 text-sm text-ink-2"><T hi="Kisi bhi naye course ya plan ki checkout pe apne aap lagega." en="Applied automatically at checkout on any new course or plan." /></p>
              <SubmitButton name="choice" value="discount" className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-navy px-4 text-sm font-bold text-white">
                <T hi="10% off chuno" en="Choose 10% off" />
              </SubmitButton>
            </form>
            <form action={pickReward} className="rounded-2xl bg-page p-4">
              <input type="hidden" name="rewardId" value={r.id} />
              <p className="font-semibold"><T hi={`Plan pe ${REFERRAL.extendMonths} mahina extra`} en={`${REFERRAL.extendMonths} extra month on a plan`} /></p>
              {plans.length ? (
                <>
                  <label htmlFor={`plan-${r.id}`} className="mt-2 block text-sm text-ink-2"><T hi="Kaunsa plan?" en="Which plan?" /></label>
                  <select id={`plan-${r.id}`} name="orderId" required className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                    {plans.map((p) => (
                      <option key={p.orderId} value={p.orderId}>
                        {p.label} · {p.active ? "chal raha, " : "expired, "}{p.expiry ? fmtDate(p.expiry) : ""}
                      </option>
                    ))}
                  </select>
                  <SubmitButton name="choice" value="extend" className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-navy px-4 text-sm font-bold text-white">
                    <T hi="1 mahina jodo" en="Add 1 month" />
                  </SubmitButton>
                </>
              ) : (
                <p className="mt-2 text-sm text-ink-3"><T hi="Abhi aapka koi plan nahi hai. 10% off chuno, ya course khareedne ke baad yahan wapas aao." en="You don't have a plan yet. Choose 10% off, or come back after buying a course." /></p>
              )}
            </form>
          </div>
        </section>
      ))}

      <section className="card mt-4 p-6">
        <h3 className="font-display text-lg font-bold"><T hi="Aapke rewards" en="Your rewards" /></h3>
        {rewards.length === 0 ? (
          <p className="mt-2 text-ink-2"><T hi="Abhi koi reward nahi. Upar wala link 2-3 doston ko bhejo." en="No rewards yet. Send the link above to 2-3 friends." /></p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-200">
            {rewards.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span>{friendName(r.friendId)} · {fmtDate(r.createdAt)}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS[r.status]?.tone ?? ""}`}><T hi={STATUS[r.status]?.hi ?? r.status} en={STATUS[r.status]?.en ?? r.status} /></span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-ink-3">
          <T
            hi="Niyam: reward sirf dost ki pehli paid kharid pe milta hai; khud ke link se kharid pe nahi. Ek reward = ek choice. 10% off ek order pe lagta hai aur upgrade credit ke saath nahi. Reward cash mein nahi badalta. Galat istemaal pe reward radd ho sakta hai."
            en="Rules: a reward is earned only on a friend's first paid purchase, not on your own. One reward = one choice. 10% off applies to one order and not with upgrade credit. Rewards can't be exchanged for cash. Rewards may be cancelled in case of misuse."
          />
        </p>
      </section>
    </AppShell>
  );
}
