import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/T";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { certificateDetails } from "@/lib/certificates";

export const metadata: Metadata = { title: "Verify Certificate" };
export const dynamic = "force-dynamic";

const longDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  const cid = (id ?? "").trim().toUpperCase().slice(0, 40);
  const d = cid ? await certificateDetails(cid) : null;
  const valid = d?.cert.status === "valid";

  return (
    <>
      <SiteHeader active="/verify" />
      <main className="mx-auto max-w-3xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold"><T hi="Certificate verify karo" en="Verify a certificate" /></h1>
        <p className="mt-2 text-ink-2"><T hi="Certificate ID daalo ya certificate ka QR code scan karo." en="Enter the certificate ID or scan the QR code on the certificate." /></p>
        <form action="/verify" className="mt-4 flex flex-wrap gap-2">
          <label htmlFor="id" className="sr-only">Certificate ID</label>
          <input id="id" name="id" defaultValue={cid} placeholder="TRA-01-2026-12345" className="min-h-12 flex-1 rounded-2xl border-0 bg-white px-4 uppercase shadow-sm" />
          <button className="min-h-12 rounded-2xl bg-navy px-6 font-bold text-white">Verify</button>
        </form>

        {cid && !d && (
          <div role="status" className="card mt-6 p-6">
            <h2 className="font-display text-xl font-bold"><T hi="Nahi mila" en="Not found" /></h2>
            <p className="mt-2 text-sm text-ink-2">
              <T hi={`${cid} ID ka koi certificate nahi mila. ID dobara check karo.`} en={`No certificate found with ID ${cid}. Please check the ID.`} />
            </p>
          </div>
        )}

        {d && (
          <div role="status" className={`card mt-6 border-l-4 p-6 ${valid ? "border-[#16A34A]" : "border-[#DC2626]"}`}>
            <p className={`text-sm font-bold ${valid ? "text-[#166534]" : "text-[#991B1B]"}`}>
              {valid ? <T hi="✓ Valid certificate" en="✓ Valid certificate" /> : <T hi="✕ Yeh certificate revoke ho chuka hai" en="✕ This certificate has been revoked" />}
            </p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-ink-3"><T hi="Naam" en="Name" /></dt><dd className="font-semibold">{d.cert.name}</dd></div>
              <div><dt className="text-ink-3">{d.kind === "path" ? "Career Course" : <T hi="Course" en="Course" />}</dt><dd className="font-semibold">{d.title}</dd></div>
              <div><dt className="text-ink-3"><T hi="Score" en="Score" /></dt><dd className="font-semibold">{d.cert.score}%{d.cert.distinction ? " · With Distinction" : ""}</dd></div>
              <div><dt className="text-ink-3"><T hi="Issue date" en="Issued on" /></dt><dd className="font-semibold">{longDate(d.cert.issuedAt)}</dd></div>
              <div><dt className="text-ink-3">Certificate ID</dt><dd className="font-mono font-semibold">{d.cert.id}</dd></div>
              <div><dt className="text-ink-3"><T hi="Issue karne wala" en="Issued by" /></dt><dd className="font-semibold">Techy Recruit Academy</dd></div>
            </dl>
            {valid && (
              <Link href={`/certificate/${d.cert.id}`} className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-navy px-5 text-sm font-bold text-white">
                <T hi="Certificate dekho" en="View certificate" />
              </Link>
            )}
            <p className="mt-4 text-xs text-ink-3">
              <T hi="Yeh Techy Recruit Academy ka skill certificate hai, government ya university degree nahi." en="This is a skill certificate from Techy Recruit Academy, not a government or university degree." />
            </p>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
