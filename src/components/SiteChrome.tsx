import Link from "next/link";
import { COMPANY } from "@/lib/company";
import { T } from "@/components/T";
import { LangSwitch } from "@/components/LangSwitch";
import { CurrencySwitch } from "@/components/Currency";
import { AccountButton } from "@/components/AccountButton";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="26" height="26" viewBox="0 0 24 24" fill="#F07467" aria-hidden="true">
      <path d="M2 5c3-1.5 6.5-1.5 9.5.5V20c-3-2-6.5-2-9.5-.5zM22 5c-3-1.5-6.5-1.5-9.5.5V20c3-2 6.5-2 9.5-.5z" />
    </svg>
  );
}

const NAV: { href: string; hi: string; en: string }[] = [
  { href: "/courses", hi: "Courses", en: "Courses" },
  { href: "/#course-finder", hi: "Course Finder", en: "Course Finder" },
  { href: "/career-courses", hi: "Career Courses", en: "Career Courses" },
  { href: "/pricing", hi: "Pricing", en: "Pricing" },
  { href: "/verify", hi: "Certificate Verify", en: "Verify Certificate" },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="mx-auto max-w-6xl px-4 pt-4">
      <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-[22px] bg-navy px-5 py-3">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <Logo />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold text-coral">Techy Recruit Academy</span>
            <span className="text-[11px] font-medium tracking-wide text-[#E2E4F3]">{COMPANY.tagline}</span>
          </span>
        </Link>
        <div className="flex flex-wrap text-sm">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active === n.href ? "page" : undefined}
              className={
                active === n.href
                  ? "rounded-full bg-page px-3 py-2.5 font-semibold text-navy"
                  : "px-3 py-2.5 text-[#E2E4F3] hover:text-white"
              }
            >
              <T hi={n.hi} en={n.en} />
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LangSwitch />
          <CurrencySwitch />
          <AccountButton />
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-12 max-w-6xl px-4 pb-10 text-center text-xs leading-relaxed text-ink-3">
      <p className="mb-3 font-display text-base font-bold text-navy">{COMPANY.brand}: {COMPANY.tagline}</p>
      <div className="mb-3 flex flex-wrap justify-center gap-4 text-sm">
        <Link href="/legal/terms">Terms &amp; Conditions</Link>
        <Link href="/legal/privacy">Privacy Policy</Link>
        <Link href="/legal/refund">Refund &amp; Cancellation</Link>
        <Link href="/legal/delivery">Delivery Policy</Link>
        <Link href="/brochure">Course Brochure</Link>
        <Link href="/affiliate">Affiliate Program</Link>
        <Link href="/contact">Contact Us</Link>
        <a href={COMPANY.mainSite}>Techy Recruit</a>
      </div>
      {COMPANY.brand} is a unit of {COMPANY.legalName} · CIN {COMPANY.cin} · GSTIN {COMPANY.gstin}
      <br />
      Registered office: {COMPANY.registeredOffice}
      <br />
      Principal place of business: {COMPANY.shortAddress} · {COMPANY.email} · {COMPANY.phone}
      <br />
      Course names may reference third-party technologies and certifications (AWS, Microsoft, Google, CompTIA, PMI, SAP, Tally, Adobe and others). Techy Recruit Academy is not affiliated with or endorsed by those vendors; courses are skill training and exam preparation only. Certificates are skill certificates issued by the company, not government or university qualifications.
    </footer>
  );
}
