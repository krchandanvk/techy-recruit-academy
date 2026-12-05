import Link from "next/link";
import { TIERS, type Tier } from "@/lib/pricing";
import { T } from "@/components/T";
import { Money } from "@/components/Money";
import { CurrencySwitch } from "@/components/Currency";

// EMI shows only once it is switched on in Razorpay (env flag), so the page
// never promises something checkout can't do.
const EMI = process.env.NEXT_PUBLIC_EMI_ENABLED === "true";
const PAYMENTS = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

function Check() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" className="mt-0.5 shrink-0 text-[#16A34A]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
  );
}

function Perks({ t }: { t: Tier }) {
  return (
    <>
      <p className="font-bold"><T {...t.headlinePerk} /></p>
      <ul className="mt-1 space-y-0.5 text-[13px] text-ink-2">
        {t.perks.map((p) => <li key={p.en} className="flex gap-1.5"><Check /><T {...p} /></li>)}
      </ul>
    </>
  );
}

function Price({ t, big = false }: { t: Tier; big?: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <del className="text-sm text-ink-3"><Money inr={t.inr.original} usd={t.usd.original} /></del>
        <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#166534]">{t.discountLabel}</span>
      </div>
      <p className={`font-display font-bold text-navy ${big ? "text-3xl" : "text-xl"}`}><Money inr={t.inr.final} usd={t.usd.final} /></p>
      <p className="text-xs text-ink-3"><T hi="GST shamil" en="incl. GST" /></p>
      {EMI && t.inr.emiNote && <p className="inr-only text-xs text-ink-3">{t.inr.emiNote}</p>}
    </div>
  );
}

function Cta({ t, full = false, bundlesOpen = true }: { t: Tier; full?: boolean; bundlesOpen?: boolean }) {
  // Pick Any 10 and All-Access open once enough courses are ready (see lib/availability).
  if (!bundlesOpen && (t.href.includes("plan=pick_10") || t.href.includes("plan=all_access"))) {
    return (
      <span className={`inline-flex min-h-11 items-center justify-center rounded-xl bg-[#FEF3C7] px-4 text-sm font-bold text-[#92400E] ${full ? "w-full" : ""}`}>
        <T hi="Jald aa raha hai" en="Coming soon" />
      </span>
    );
  }
  const cls = t.isFeatured ? "bg-coral-dark text-white" : "border-2 border-navy bg-white text-navy";
  return (
    <Link href={PAYMENTS ? t.href : t.href.startsWith("/checkout") ? "/login" : t.href}
      className={`inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-bold no-underline ${cls} ${full ? "w-full" : ""}`}>
      <T {...t.ctaText} />
    </Link>
  );
}

/** Pricing section: desktop table (md+) and stacked cards (mobile), INR/USD switch in the header. */
export function PricingTable({ heading = true, id, bundlesOpen = true }: { heading?: boolean; id?: string; bundlesOpen?: boolean }) {
  return (
    <section id={id} aria-labelledby="pricing-title" className="mt-16 scroll-mt-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        {heading && (
          <div>
            <h2 id="pricing-title" className="font-display text-2xl font-bold sm:text-3xl"><T hi="Jitne zyada courses, utna sasta" en="The more courses you take, the less you pay" /></h2>
            <p className="mt-1 text-ink-2">
              <T hi="6 mahine se 2 saal tak ke plans pe ek course ki asli keemat. Saare prices mein GST shamil hai (koi chhupa charge nahi)." en="True per-course cost across 6-month to 2-year plans. All prices inclusive of GST (no hidden charges)." />
            </p>
          </div>
        )}
        <div className="mx-auto md:mx-0"><CurrencySwitch dark={false} /></div>
      </div>

      {/* Desktop table */}
      <div className="card mt-5 hidden overflow-hidden md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-page text-xs text-ink-3">
            <tr>
              <th className="p-4">Plan</th>
              <th className="p-4"><T hi="Kya milega" en="What you get" /></th>
              <th className="p-4"><T hi="Validity" en="Validity" /></th>
              <th className="p-4">Price</th>
              <th className="p-4"><T hi="Ek course" en="Per course" /></th>
              <th className="p-4"><T hi="Ek course / mahina" en="Per course / month" /></th>
              <th className="p-4"><span className="sr-only">Action</span></th>
            </tr>
          </thead>
          <tbody>
            {TIERS.map((t) => (
              <tr key={t.id} className={`border-t border-slate-100 align-top ${t.isFeatured ? "bg-coral-tint/70" : ""}`}>
                <td className="p-4">
                  <p className="font-display text-base font-bold"><T {...t.name} /></p>
                  {t.badge && <span className="mt-1 inline-block rounded-full bg-navy px-2 py-0.5 text-[11px] font-semibold text-white">{t.badge}</span>}
                </td>
                <td className="p-4"><Perks t={t} /></td>
                <td className="p-4 font-semibold"><T {...t.validity} /></td>
                <td className="p-4"><Price t={t} /></td>
                <td className="p-4 font-semibold"><Money inr={t.inr.perCourse} usd={t.usd.perCourse} /></td>
                <td className="p-4 text-xs text-ink-3"><Money inr={t.inr.perMonth} usd={t.usd.perMonth} /></td>
                <td className="p-4"><Cta t={t} bundlesOpen={bundlesOpen} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="mt-5 space-y-4 md:hidden">
        {TIERS.map((t) => (
          <li key={t.id} className={`card p-5 ${t.isFeatured ? "border-2 border-coral-dark" : ""}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-lg font-bold"><T {...t.name} /></p>
                <p className="text-xs font-semibold text-ink-3"><T {...t.validity} /></p>
              </div>
              {t.badge && <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] font-semibold text-white">{t.badge}</span>}
            </div>
            <div className="mt-3"><Price t={t} big /></div>
            <p className="mt-1 text-xs text-ink-2">
              <T hi="Ek course" en="Per course" />: <strong><Money inr={t.inr.perCourse} usd={t.usd.perCourse} /></strong> · <Money inr={t.inr.perMonth} usd={t.usd.perMonth} />
            </p>
            <div className="mt-3"><Perks t={t} /></div>
            <div className="mt-4"><Cta t={t} full bundlesOpen={bundlesOpen} /></div>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs text-ink-3">
        <T hi="Career Course mein 3 ya 4 courses hote hain; upar 4 courses ke hisaab se." en="A Career Course has 3 or 4 courses; per-course figures assume 4." />{" "}
        <span className="usd-only"><T hi="USD prices international cards ke liye hain." en="USD prices are for international cards." /> </span>
        <Link href="/pricing" className="underline"><T hi="Poori pricing" en="Full pricing" /></Link>
      </p>
    </section>
  );
}
