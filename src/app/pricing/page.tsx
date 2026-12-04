import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { PLANS, inr, gstBreakup } from "@/lib/pricing";
import { T } from "@/components/T";

const COURSES_EN: Record<string, string> = {
  single: "1 course, Hinglish + English",
  pick3: "3 course credits, choose any courses",
  path: "3-4 courses of one career path + bonus path certificate",
  pick5: "5 course credits",
  all: "All 50 courses + new courses",
};

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  const ka = gstBreakup(999, "Karnataka");
  const other = gstBreakup(999, "Maharashtra");
  return (
    <>
      <SiteHeader active="/pricing" />
      <main className="mx-auto max-w-6xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold"><T hi="Seedhi, sasti pricing" en="Simple, low-cost pricing" /></h1>
        <p className="mt-2 text-ink-2"><T hi="Har plan mein free certificate. Prices GST se pehle ke hain." en="Every plan includes a free certificate. Prices are before GST." /></p>
        <div className="card mt-6 overflow-x-auto p-2">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-xs text-ink-3">
              <tr>
                <th className="p-3">Plan</th>
                <th className="p-3"><T hi="Kya milega" en="What you get" /></th>
                <th className="p-3">MRP</th>
                <th className="p-3">6 months + 1 FREE</th>
                <th className="p-3">12 months + 3 FREE</th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((p) => (
                <tr key={p.type} className={`border-t border-slate-100 ${p.highlight ? "bg-coral-tint" : ""}`}>
                  <td className="p-3 font-bold">
                    {p.name}
                    {p.highlight && <span className="ml-2 rounded-full bg-navy px-2 py-0.5 text-[11px] text-white">{p.highlight}</span>}
                  </td>
                  <td className="p-3 text-ink-2"><T hi={p.courses} en={COURSES_EN[p.type]} /></td>
                  <td className="p-3 text-ink-3"><s>{inr(p.mrp)}</s></td>
                  <td className="p-3 font-semibold">{inr(p.price["6m"])} + GST</td>
                  <td className="p-3 font-semibold">{inr(p.price["12m"])} + GST</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <section className="card p-6">
            <h2 className="font-display text-lg font-bold"><T hi="GST kaise lagta hai" en="How GST is charged" /></h2>
            <p className="mt-2 text-sm text-ink-2"><T hi="Seller Karnataka mein registered hai. Example: ₹999 plan." en="The seller is registered in Karnataka. Example: ₹999 plan." /></p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>Karnataka: CGST {inr(ka.cgst, 2)} + SGST {inr(ka.sgst, 2)} = <strong>{inr(ka.total, 2)}</strong></li>
              <li><T hi="Doosre states" en="Other states" />: IGST {inr(other.igst, 2)} = <strong>{inr(other.total, 2)}</strong></li>
            </ul>
          </section>
          <section className="card p-6">
            <h2 className="font-display text-lg font-bold">Important</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
              <li><T hi="No-refund policy: price market se bahut kam hai. Pehle free preview lessons dekh lo." en="No-refund policy: prices are far below market rates. Watch the free preview lessons first." /></li>
              <li><T hi="Coupon / affiliate code se price upar ke final price se neeche nahi jaata." en="Coupon and affiliate codes never take the price below the final price shown above." /></li>
              <li><T hi="Plan expire hone pe course lock; renew karte hi progress wahin se." en="When a plan expires the course locks; renew to continue where you left off." /></li>
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
