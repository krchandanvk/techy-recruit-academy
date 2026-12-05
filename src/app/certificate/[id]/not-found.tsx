import Link from "next/link";
import { T } from "@/components/T";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

// Shown for an unknown or removed certificate ID (e.g. an old or mistyped link a recruiter opens).
export default function CertificateNotFound() {
  return (
    <>
      <SiteHeader active="/verify" />
      <main className="mx-auto max-w-xl px-4">
        <div className="card mt-12 p-8">
          <h1 className="font-display text-2xl font-bold"><T hi="Yeh certificate nahi mila" en="Certificate not found" /></h1>
          <p className="mt-2 text-ink-2">
            <T hi="Is ID ka koi certificate hamare records mein nahi hai. ID dobara check karo (jaise TRA-06-2026-12345) aur neeche verify karo." en="There's no certificate with this ID in our records. Check the ID (like TRA-06-2026-12345) and verify it below." />
          </p>
          <form action="/verify" className="mt-5 flex flex-wrap gap-2">
            <label htmlFor="cert-id" className="sr-only">Certificate ID</label>
            <input id="cert-id" name="id" placeholder="TRA-..." className="min-h-12 flex-1 rounded-2xl border border-slate-300 px-4" />
            <button className="min-h-12 rounded-2xl bg-navy px-6 font-bold text-white"><T hi="Verify karo" en="Verify" /></button>
          </form>
          <p className="mt-4 text-sm text-ink-3">
            <T hi="Sawaal ho toh likho:" en="Questions? Write to" /> <a className="underline" href="mailto:academy@techyrecruit.com">academy@techyrecruit.com</a>
          </p>
          <Link href="/" className="mt-4 inline-block text-sm font-semibold text-coral-text"><T hi="Homepage pe jao" en="Go to home" /></Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
