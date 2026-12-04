import type { Metadata } from "next";
import { T } from "@/components/T";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

export const metadata: Metadata = { title: "Verify Certificate" };

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  const cid = (id ?? "").trim().toUpperCase();
  return (
    <>
      <SiteHeader active="/verify" />
      <main className="mx-auto max-w-3xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold"><T hi="Certificate verify karo" en="Verify a certificate" /></h1>
        <p className="mt-2 text-ink-2"><T hi="Certificate ID daalo ya certificate ka QR code scan karo." en="Enter the certificate ID or scan the QR code on the certificate." /></p>
        <form action="/verify" className="mt-4 flex flex-wrap gap-2">
          <label htmlFor="id" className="sr-only">Certificate ID</label>
          <input id="id" name="id" defaultValue={cid} placeholder="TRA-XX-2026-00000" className="min-h-12 flex-1 rounded-2xl border-0 bg-white px-4 uppercase shadow-sm" />
          <button className="min-h-12 rounded-2xl bg-navy px-6 font-bold text-white">Verify</button>
        </form>
        {cid && (
          <div role="status" className="card mt-6 p-6">
            <h2 className="font-display text-xl font-bold">Not found</h2>
            <p className="mt-2 text-sm text-ink-2">
              <T
                hi={`${cid} naam ka koi certificate nahi mila. Academy abhi launch nahi hui hai, isliye abhi koi certificate issue nahi hua hai.`}
                en={`No certificate found with ID ${cid}. The academy has not launched yet, so no certificates have been issued.`}
              />
            </p>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
