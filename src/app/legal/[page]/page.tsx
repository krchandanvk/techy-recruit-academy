import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { COMPANY } from "@/lib/company";

const PAGES: Record<string, { title: string; body: string[] }> = {
  terms: {
    title: "Terms of Use",
    body: [
      `These terms govern use of ${COMPANY.brand}, operated by ${COMPANY.legalName} (GSTIN ${COMPANY.gstin}), ${COMPANY.address}.`,
      "Access to paid courses is personal, non-transferable and valid only for the purchased plan period. Sharing accounts, recording, copying, downloading or redistributing course content is not allowed and may lead to account revocation without refund.",
      "Certificates are skill certificates issued by the company on meeting the stated assessment rules. They are not government, university or vendor certifications.",
      "Course names may reference third-party technologies and certifications. The company is not affiliated with or endorsed by those vendors.",
      "Courses on finance and stock markets are for education only and are not investment advice.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      `${COMPANY.legalName} collects your name, email, mobile number, state and learning activity to provide courses, invoices, certificates and reminders.`,
      "WhatsApp and email reminders are sent only with your consent, and you can opt out at any time.",
      "Your profile is shared with Techy Recruit's recruitment team only if you opt in to job opportunities.",
      `You can request access to or deletion of your data by writing to ${COMPANY.email}.`,
    ],
  },
  refund: {
    title: "Refund and Cancellation Policy",
    body: [
      "All course plans are priced far below market rates. Purchases are final and non-refundable.",
      "Please review the free preview lessons before buying.",
      "If a payment is charged twice, or charged without course access being granted due to a technical error, the extra or failed amount will be returned to the original payment method.",
      `For payment issues write to ${COMPANY.email}.`,
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((page) => ({ page }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  return { title: PAGES[page]?.title ?? "Legal" };
}

export default async function LegalPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const p = PAGES[page];
  if (!p) notFound();
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold">{p.title}</h1>
        <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Draft: legal review pending before launch.</p>
        <div className="card mt-4 space-y-4 p-6 leading-relaxed text-ink-2">
          {p.body.map((b) => <p key={b}>{b}</p>)}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
