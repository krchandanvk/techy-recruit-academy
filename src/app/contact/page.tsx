import type { Metadata } from "next";
import { T } from "@/components/T";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Techy Recruit Academy for course, payment and certificate support.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold">Contact Us</h1>
        <p className="mt-2 text-ink-2"><T hi="Course, payment ya certificate se juda koi bhi sawaal ho, humein likho. Hum 1-2 business days mein jawab dete hain." en="Write to us with any question about courses, payments or certificates. We reply within 1-2 business days." /></p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <section className="card p-6">
            <h2 className="font-display text-lg font-bold">Support</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-ink-3">Email</dt>
                <dd><a href={`mailto:${COMPANY.email}`} className="font-semibold text-coral-text">{COMPANY.email}</a></dd>
              </div>
              <div>
                <dt className="text-ink-3">Phone</dt>
                <dd><a href={COMPANY.phoneHref} className="font-semibold text-coral-text">{COMPANY.phone}</a></dd>
              </div>
              <div>
                <dt className="text-ink-3">Support hours</dt>
                <dd>Monday to Saturday, 10:00 AM to 6:00 PM IST</dd>
              </div>
              <div>
                <dt className="text-ink-3">Payment issues</dt>
                <dd><T hi="Apna registered email aur Razorpay payment ID saath bhejo." en="Include your registered email and Razorpay payment ID." /></dd>
              </div>
            </dl>
          </section>
          <section className="card p-6">
            <h2 className="font-display text-lg font-bold">Company</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div><dt className="text-ink-3">Legal name</dt><dd className="font-semibold">{COMPANY.legalName}</dd></div>
              <div><dt className="text-ink-3">Brand</dt><dd>{COMPANY.brand}</dd></div>
              <div><dt className="text-ink-3">CIN</dt><dd>{COMPANY.cin}</dd></div>
              <div><dt className="text-ink-3">GSTIN</dt><dd>{COMPANY.gstin}</dd></div>
              <div><dt className="text-ink-3">Registered office</dt><dd>{COMPANY.registeredOffice}</dd></div>
              <div><dt className="text-ink-3">Principal place of business (operations)</dt><dd>{COMPANY.shortAddress}</dd></div>
              <div><dt className="text-ink-3">Website</dt><dd><a href={COMPANY.mainSite} className="text-coral-text">{COMPANY.mainSite.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a></dd></div>
            </dl>
          </section>
        </div>
        <section className="card mt-4 p-6 text-sm">
          <h2 className="font-display text-lg font-bold">Grievance Officer</h2>
          <p className="mt-2 text-ink-2">
            {COMPANY.director}, Director · <a href={`mailto:${COMPANY.email}`} className="text-coral-text">{COMPANY.email}</a> ·{" "}
            <a href={COMPANY.phoneHref} className="text-coral-text">{COMPANY.phone}</a> · {COMPANY.shortAddress}.
            Complaints are acknowledged within 48 hours and resolved within 30 days.
          </p>
          <p className="mt-3 text-ink-3">
            Policies: <Link href="/legal/terms" className="underline">Terms</Link> · <Link href="/legal/privacy" className="underline">Privacy</Link> ·{" "}
            <Link href="/legal/refund" className="underline">Refund and Cancellation</Link> · <Link href="/legal/delivery" className="underline">Delivery</Link>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
