import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { PricingTable } from "@/components/PricingTable";
import { getAvailability } from "@/lib/availability";

export const revalidate = 300;
import { gstFromInclusive, inr, TIERS } from "@/lib/pricing";
import { T } from "@/components/T";
import { COURSES } from "@/data/courses";

export const metadata: Metadata = { title: "Pricing" };

const PRICE_INR: Record<string, number> = { single: 699, career_path: 2396, pick_10: 4990, all_access: 19950 };

export default async function PricingPage() {
  return (
    <>
      <SiteHeader active="/pricing" />
      <main className="mx-auto max-w-6xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold"><T hi="Seedhi, saaf pricing" en="Simple, clear pricing" /></h1>
        <p className="mt-2 max-w-2xl text-ink-2">
          <T hi="Har plan mein free certificate. Jo price dikhta hai wahi final payment hai: 18% GST pehle se shamil hai, checkout pe kuch extra nahi." en="Every plan includes a free certificate. The price you see is what you pay: 18% GST is already included, nothing is added at checkout." />
        </p>

        <PricingTable heading={false} bundlesOpen={(await getAvailability()).bundlesOpen} />

        <section className="card mt-6 p-6">
          <h2 className="font-display text-lg font-bold"><T hi="Kaise kharidein" en="How to buy" /></h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
            <li><T hi="Single course: course page pe 'Abhi enroll karo'." en="Single course: 'Enroll now' on the course page." /> <Link href="/courses" className="underline">Courses</Link></li>
            <li><T hi="Career Course: Career Courses page pe apna Career Course chuno." en="Career Course: choose your Career Course on the Career Courses page." /> <Link href="/career-courses" className="underline">Career Courses</Link></li>
            <li><T hi="Pick Any 10: payment ke baad dashboard mein 'Courses chuno' se apni pasand ke 10 courses ek-ek karke unlock karo." en="Pick Any 10: after payment, unlock any 10 courses one by one from 'Choose courses' in your dashboard." /></li>
            <li><T hi={`All-Access: payment hote hi saare ${COURSES.length} courses khul jaate hain.`} en={`All-Access: all ${COURSES.length} courses unlock as soon as you pay.`} /></li>
          </ul>
        </section>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <section className="card p-6">
            <h2 className="font-display text-lg font-bold"><T hi="Price mein GST kitna hai" en="How much of the price is GST" /></h2>
            <p className="mt-2 text-sm text-ink-2">
              <T hi="Seller Karnataka mein registered hai (SAC 999293). Invoice pe price ko taxable value + GST mein toda jaata hai:" en="The seller is registered in Karnataka (SAC 999293). The invoice splits the price into taxable value + GST:" />
            </p>
            <table className="mt-3 w-full text-sm tabular-nums">
              <thead className="text-xs text-ink-3"><tr><th className="py-1 text-left">Plan</th><th className="py-1 text-right"><T hi="Taxable" en="Taxable" /></th><th className="py-1 text-right">GST 18%</th><th className="py-1 text-right">Total</th></tr></thead>
              <tbody>
                {TIERS.map((t) => {
                  const g = gstFromInclusive(PRICE_INR[t.id], "Maharashtra");
                  return (
                    <tr key={t.id} className="border-t border-slate-100">
                      <td className="py-1.5"><T {...t.name} /></td>
                      <td className="py-1.5 text-right">{inr(g.taxable, 2)}</td>
                      <td className="py-1.5 text-right">{inr(g.igst, 2)}</td>
                      <td className="py-1.5 text-right font-semibold">{inr(g.total)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-ink-3"><T hi="Karnataka ke buyers ke liye GST CGST 9% + SGST 9% mein, baaki states mein IGST 18%. Total wahi rehta hai." en="For Karnataka buyers GST is split into CGST 9% + SGST 9%; other states pay IGST 18%. The total stays the same." /></p>
          </section>
          <section className="card p-6">
            <h2 className="font-display text-lg font-bold">Important</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
              <li><T hi="No-refund policy: price market se bahut kam hai. Pehle free preview lessons dekh lo." en="No-refund policy: prices are far below market rates. Try the free preview lessons first." /></li>
              <li><T hi="Valid coupon codes give up to 20% off the displayed selling price. Affiliate and invite codes do not reduce your own checkout price." en="Valid coupon codes give up to 20% off the displayed selling price. Affiliate and invite codes do not reduce your own checkout price." /></li>
              <li><T hi="Plan expire hone pe course lock; renew karte hi progress wahin se." en="When a plan expires the course locks; renew to continue where you left off." /></li>
              <li><T hi="Company referral sirf All-Access ke eligible students ke liye hai: course poora, certificate aur profile hiring manager ki screening mein fit. Referral job ki guarantee nahi hai." en="Company referrals are for eligible All-Access students: course completed, certified, and a profile that fits a hiring manager's screening. A referral is not a job guarantee." /></li>
              <li><T hi="USD prices international cards ke liye hain. India se pay kar rahe ho toh INR chuno (UPI, net banking, Indian cards)." en="USD prices are for international cards. Paying from India? Choose INR for UPI, net banking and Indian cards." /></li>
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
