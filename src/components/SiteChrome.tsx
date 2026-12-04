import Link from "next/link";
import { COMPANY } from "@/lib/company";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="26" height="26" viewBox="0 0 24 24" fill="#F07467" aria-hidden="true">
      <path d="M2 5c3-1.5 6.5-1.5 9.5.5V20c-3-2-6.5-2-9.5-.5zM22 5c-3-1.5-6.5-1.5-9.5.5V20c3-2 6.5-2 9.5-.5z" />
    </svg>
  );
}

const NAV = [
  { href: "/courses", label: "Courses" },
  { href: "/#course-finder", label: "Course Finder" },
  { href: "/career-paths", label: "Career Paths" },
  { href: "/pricing", label: "Pricing" },
  { href: "/verify", label: "Verify Certificate" },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="mx-auto max-w-6xl px-4 pt-4">
      <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-navy px-5 py-3">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <Logo />
          <span className="font-display text-lg font-bold text-coral">Techy Recruit Academy</span>
        </Link>
        <div className="flex flex-wrap gap-1 text-sm">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active === n.href ? "page" : undefined}
              className={
                active === n.href
                  ? "rounded-full bg-page px-4 py-2.5 font-semibold text-navy"
                  : "px-4 py-2.5 text-[#E2E4F3] hover:text-white"
              }
            >
              {n.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link href="/login" className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-white">
            Login
          </Link>
          <a
            href={`mailto:${COMPANY.email}?subject=Techy%20Recruit%20Academy%20-%20Early%20access`}
            className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white"
          >
            Early access
          </a>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-12 max-w-6xl px-4 pb-10 text-center text-xs leading-relaxed text-ink-3">
      <div className="mb-3 flex flex-wrap justify-center gap-4 text-sm">
        <Link href="/legal/terms">Terms &amp; Conditions</Link>
        <Link href="/legal/privacy">Privacy Policy</Link>
        <Link href="/legal/refund">Refund &amp; Cancellation</Link>
        <Link href="/legal/delivery">Delivery Policy</Link>
        <Link href="/contact">Contact Us</Link>
        <a href={COMPANY.mainSite}>Techy Recruit</a>
      </div>
      {COMPANY.brand} is a unit of {COMPANY.legalName} · GSTIN {COMPANY.gstin}
      <br />
      {COMPANY.shortAddress} · {COMPANY.email} · {COMPANY.phone}
      <br />
      Course names may reference third-party technologies and certifications (AWS, Microsoft, Google, CompTIA, PMI, SAP, Tally, Adobe and others). Techy Recruit Academy is not affiliated with or endorsed by those vendors; courses are skill training and exam preparation only. Certificates are skill certificates issued by the company, not government or university qualifications.
    </footer>
  );
}
