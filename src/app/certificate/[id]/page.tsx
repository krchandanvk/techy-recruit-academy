import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { getCurrentUser } from "@/lib/auth";
import { certificateDetails, TEMPLATES } from "@/lib/certificates";
import { COMPANY } from "@/lib/company";
import { T } from "@/components/T";
import { SubmitButton } from "@/components/SubmitButton";
import { PrintButton } from "@/components/PrintButton";
import { chooseTemplate } from "@/app/test/actions";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const d = await certificateDetails(id);
  return {
    title: d ? `${d.cert.name}: ${d.title} certificate` : "Certificate",
    robots: { index: false },
  };
}

const longDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function CertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const d = await certificateDetails(id);
  if (!d) notFound();
  const { cert } = d;
  const viewer = await getCurrentUser();
  const mine = viewer?.id === cert.userId;
  const verifyUrl = `${COMPANY.academyUrl}/verify?id=${cert.id}`;
  const qr = await QRCode.toString(verifyUrl, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#1E2148", light: "#0000" } });
  const revoked = cert.status !== "valid";
  const issued = cert.issuedAt;
  const linkedIn =
    "https://www.linkedin.com/profile/add?" +
    new URLSearchParams({
      startTask: "CERTIFICATION_NAME",
      name: `${d.title}${cert.distinction ? " (With Distinction)" : ""}`,
      organizationName: COMPANY.brand,
      issueYear: String(issued.getFullYear()),
      issueMonth: String(issued.getMonth() + 1),
      certUrl: verifyUrl,
      certId: cert.id,
    }).toString();

  return (
    <main className="cert-page mx-auto max-w-5xl px-4 py-8">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href={mine ? "/dashboard/certificates" : "/"} className="text-sm font-semibold text-coral-text">
          ← {mine ? <T hi="Mere certificates" en="My certificates" /> : COMPANY.brand}
        </Link>
        {!revoked && (
          <div className="flex flex-wrap gap-2">
            <a href={`/certificate/${cert.id}/pdf`} download className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">
              <T hi="Certificate download karo (PDF)" en="Download certificate (PDF)" />
            </a>
            <PrintButton className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold">
              <T hi="Print" en="Print" />
            </PrintButton>
            {mine && (
              <a href={linkedIn} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-[#0A66C2] px-4 text-sm font-bold text-white">
                <T hi="LinkedIn pe jodo" en="Add to LinkedIn" />
              </a>
            )}
          </div>
        )}
      </div>

      {revoked && (
        <p role="alert" className="mb-5 rounded-xl bg-[#FEE2E2] px-4 py-3 text-sm text-[#991B1B]">
          <T hi="Yeh certificate cancel (revoke) ho chuka hai aur ab valid nahi hai." en="This certificate has been revoked and is no longer valid." />
        </p>
      )}

      <article className={`cert cert-${cert.template.toLowerCase()}${revoked ? " cert-revoked" : ""}`} aria-label="Certificate">
        <div className="cert-inner">
          <header className="cert-head">
            <div className="cert-brand">
              <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path fill="currentColor" d="M3 5.5C5.5 4.3 8.6 4.2 11 5.6V19c-2.4-1.3-5.5-1.2-8 0V5.5Zm10 .1c2.4-1.4 5.5-1.3 8-.1V19c-2.5-1.2-5.6-1.3-8 0V5.6Z" /></svg>
              <div>
                <p className="cert-brand-name">{COMPANY.brand}</p>
                <p className="cert-brand-tag">{COMPANY.tagline}</p>
              </div>
            </div>
            {cert.distinction && <p className="cert-badge">With Distinction</p>}
          </header>

          <p className="cert-kicker">{d.kind === "path" ? "Career Course Certificate" : "Certificate of Completion"}</p>
          <p className="cert-presented">This is to certify that</p>
          <h1 className="cert-name">{cert.name}</h1>
          <p className="cert-presented">
            {d.kind === "path" ? "has completed every course of the" : "has successfully completed the course"}
          </p>
          <h2 className="cert-course">{d.title}</h2>
          <p className="cert-score">
            Final assessment score: <strong>{cert.score}%</strong> · Issued on {longDate(issued)}
          </p>
          {d.skills.length > 0 && (
            <p className="cert-skills">
              {d.kind === "path" ? "Courses: " : "Skills covered: "}
              {d.skills.join(" · ")}
            </p>
          )}

          <footer className="cert-foot">
            <div className="cert-sign">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/signature-director.png" alt={`Signature of ${COMPANY.director}`} className="cert-signature-img" />
              <p className="cert-sign-line">{COMPANY.director}, Director</p>
              <p className="cert-sign-org">{COMPANY.legalName}</p>
            </div>
            <div className="cert-verify">
              <div className="cert-qr" dangerouslySetInnerHTML={{ __html: qr }} />
              <div>
                <p className="cert-id">ID: {cert.id}</p>
                <p className="cert-url">academy.techyrecruit.com/verify</p>
              </div>
            </div>
          </footer>
          <p className="cert-legal">
            A skill certificate from {COMPANY.brand}, a unit of {COMPANY.legalName} (CIN {COMPANY.cin}), {COMPANY.shortAddress}. Not a government or university degree. Product and vendor names belong to their owners; this course is not affiliated with or endorsed by them.
          </p>
        </div>
      </article>

      {mine && !revoked && (
        <section className="no-print card mt-6 p-5">
          <h2 className="font-display text-lg font-bold"><T hi="Design chuno" en="Pick a design" /></h2>
          <p className="mt-1 text-sm text-ink-2">
            <T hi="Sirf look badlega. Naam, course, score, date, ID aur QR har design mein same rahenge." en="Only the look changes. Name, course, score, date, ID and QR stay the same in every design." />
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TEMPLATES.map((t) => (
              <form key={t.id} action={chooseTemplate}>
                <input type="hidden" name="id" value={cert.id} />
                <input type="hidden" name="template" value={t.id} />
                <SubmitButton
                  aria-pressed={cert.template === t.id}
                  className={`min-h-11 rounded-xl border px-4 text-sm font-semibold ${cert.template === t.id ? "border-navy bg-navy text-white" : "border-slate-200 bg-white hover:border-navy"}`}
                >
                  {t.en}
                </SubmitButton>
              </form>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink-3">
            <T hi="PDF ke liye: 'PDF download / print' dabao, printer mein 'Save as PDF' chuno, layout Landscape." en="For a PDF: press 'Download PDF / print', pick 'Save as PDF' as the printer, layout Landscape." />
          </p>
        </section>
      )}
    </main>
  );
}
