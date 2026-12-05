import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { T } from "@/components/T";
import { gstFromInclusive, inr, TIERS } from "@/lib/pricing";
import { AFFILIATE, commissionOn } from "@/lib/affiliates";

export const metadata: Metadata = {
  title: "Affiliate Program: Refer & Earn 10%",
  description: "Techy Recruit Academy affiliate program. Share your referral link and earn 10% on every successful course purchase.",
};

const PRICE_INR: Record<string, number> = { single: 699, career_path: 2396, pick_10: 4990, all_access: 19950 };

const STEPS = [
  { hi: "Apply karo", en: "Apply", d: { hi: "Login karke 2 minute ka form bharo: aap kaun ho aur kaise promote karoge.", en: "Log in and fill a 2-minute form: who you are and how you'll promote." } },
  { hi: "Approval", en: "Get approved", d: { hi: "Hamari team 2-3 working days mein review karke aapka referral code banati hai.", en: "Our team reviews it in 2-3 working days and creates your referral code." } },
  { hi: "Link share karo", en: "Share your link", d: { hi: "Apna link WhatsApp, LinkedIn, YouTube, Instagram ya class mein share karo.", en: "Share your link on WhatsApp, LinkedIn, YouTube, Instagram or in class." } },
  { hi: "10% kamao", en: "Earn 10%", d: { hi: "Har successful purchase pe 10% commission, dashboard mein live dikhega.", en: "10% commission on every successful purchase, tracked live in your dashboard." } },
];

export default function AffiliatePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4">
        <section className="mt-6 rounded-3xl bg-navy px-6 py-12 text-white sm:px-10">
          <p className="text-sm font-semibold text-coral">Techy Recruit Academy Affiliate Program</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            <T hi="Refer karo, har successful purchase pe 10% kamao." en="Refer learners and earn 10% on every successful purchase." />
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-[#E2E4F3]">
            <T
              hi="Students, working professionals, teachers aur creators: jo bhi logon ko career mein aage badhne mein madad karta hai, woh apply kar sakta hai. Koi joining fee nahi."
              en="Students, working professionals, teachers and creators: anyone who helps people grow their careers can apply. No joining fee."
            />
          </p>
          <Link href="/dashboard/affiliate" className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-coral px-6 font-bold text-navy">
            <T hi="Affiliate ke liye apply karo" en="Apply to be an affiliate" />
          </Link>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-bold"><T hi="Kaise kaam karta hai" en="How it works" /></h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.en} className="card p-5">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-coral font-bold text-navy">{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-bold"><T hi={s.hi} en={s.en} /></h3>
                <p className="mt-1 text-sm text-ink-2"><T {...s.d} /></p>
              </li>
            ))}
          </ol>
        </section>

        <section className="card mt-8 p-6">
          <h2 className="font-display text-xl font-bold"><T hi="Aap har sale pe kitna kamaoge" en="What you earn per sale" /></h2>
          <p className="mt-1 text-sm text-ink-2">
            <T hi="Commission = buyer ne jo pay kiya uska 10%, GST hata ke (GST sarkar ko jaata hai)." en="Commission = 10% of what the buyer paid, excluding GST (GST goes to the government)." />
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm tabular-nums">
              <thead className="text-xs text-ink-3">
                <tr><th className="py-2 text-left">Plan</th><th className="py-2 text-right"><T hi="Buyer pay karta hai" en="Buyer pays" /></th><th className="py-2 text-right"><T hi="GST ke bina" en="Excl. GST" /></th><th className="py-2 text-right"><T hi="Aapka 10%" en="Your 10%" /></th></tr>
              </thead>
              <tbody>
                {TIERS.map((t) => {
                  const g = gstFromInclusive(PRICE_INR[t.id], "Maharashtra");
                  return (
                    <tr key={t.id} className="border-t border-slate-100">
                      <td className="py-2"><T {...t.name} /></td>
                      <td className="py-2 text-right">{inr(g.total)}</td>
                      <td className="py-2 text-right">{inr(g.taxable, 2)}</td>
                      <td className="py-2 text-right font-bold text-[#166534]">{inr(commissionOn(g.taxable), 2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-2">
            <T hi="Example: aapke link se mahine mein 10 log Career Course lein toh aapki kamai lagbhag ₹2,030." en="Example: if 10 people buy a Career Course through your link in a month, you earn about ₹2,030." />
          </p>
        </section>

        <section className="card mt-6 p-6">
          <h2 className="font-display text-xl font-bold"><T hi="Program ke niyam" en="Program rules" /></h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
            <li><T hi={`"Successful referral" = aapke link (ya aapka code checkout pe daal ke) se hua paid order. Link click ke ${AFFILIATE.cookieDays} din tak gina jaata hai; agar buyer ne baad mein kisi aur ka link khola toh aakhri link gina jaayega.`} en={`A "successful referral" is a paid order made through your link (or with your code entered at checkout). A click counts for ${AFFILIATE.cookieDays} days; if the buyer later opens someone else's link, the last link counts.`} /></li>
            <li><T hi="Apne khud ke code ya link se kharidne pe commission nahi milta." en="No commission on purchases made with your own code or link." /></li>
            <li><T hi={`Commission payment ke ${AFFILIATE.holdDays} din baad payable hota hai. Failed, duplicate ya reverse hua payment ka commission cancel hota hai.`} en={`A commission becomes payable ${AFFILIATE.holdDays} days after the payment. Commissions on failed, duplicate or reversed payments are cancelled.`} /></li>
            <li><T hi={`Payout har mahine UPI ya bank transfer se, jab payable balance ₹${AFFILIATE.minPayout} ya zyada ho. Income Tax ke niyam ke hisaab se TDS kat sakta hai, iske liye PAN maanga ja sakta hai.`} en={`Payouts are made monthly by UPI or bank transfer once your payable balance is ₹${AFFILIATE.minPayout} or more. TDS may be deducted as per Income Tax rules, for which your PAN may be requested.`} /></li>
            <li><T hi="Spam, fake reviews, jhoothe vaade (jaise 'job guarantee'), Techy Recruit ke naam se ads ya brand keywords pe paid ads mana hain. Niyam todne pe account band aur commission cancel ho sakta hai." en="Spam, fake reviews, false promises (such as 'job guarantee'), ads in Techy Recruit's name or paid ads on our brand keywords are not allowed. Breaking the rules can lead to account closure and cancelled commissions." /></li>
            <li><T hi="Techy Recruit Academy kabhi bhi program ke niyam ya commission rate badal sakti hai; badlaav ki soochna pehle di jaayegi aur pehle ke successful referrals pe purana rate lagega." en="Techy Recruit Academy may change the program rules or commission rate; changes will be announced in advance and earlier successful referrals keep the old rate." /></li>
          </ul>
          <Link href="/dashboard/affiliate" className="mt-5 inline-flex min-h-12 items-center rounded-2xl bg-coral-dark px-6 font-bold text-white">
            <T hi="Abhi apply karo" en="Apply now" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
