import Link from "next/link";
import { COMPANY } from "@/lib/company";
import { T } from "@/components/T";
import { LangSwitch } from "@/components/LangSwitch";
import { CurrencySwitch } from "@/components/Currency";
import { AccountButton } from "@/components/AccountButton";
import { MobileMenu } from "@/components/MobileMenu";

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
  const link = (n: (typeof NAV)[number], mobile: boolean) => (
    <Link
      key={n.href}
      href={n.href}
      aria-current={active === n.href ? "page" : undefined}
      className={
        (mobile ? "flex min-h-12 items-center rounded-xl px-4 text-base " : "whitespace-nowrap rounded-full px-3 py-2 ") +
        (active === n.href ? "bg-page font-semibold text-navy" : "text-[#E2E4F3] hover:text-white")
      }
    >
      <T hi={n.hi} en={n.en} />
    </Link>
  );
  return (
    <header className="mx-auto max-w-6xl px-4 pt-3 sm:pt-4">
      <nav aria-label="Main" className="relative flex items-center justify-between gap-3 rounded-[22px] bg-navy px-4 py-2.5 sm:px-5 sm:py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2 no-underline">
          <Logo className="flex-none" />
          <span className="truncate whitespace-nowrap font-display text-[15px] font-bold leading-tight text-coral sm:text-lg">Techy Recruit Academy</span>
        </Link>
        <div className="hidden items-center text-sm xl:flex">{NAV.map((n) => link(n, false))}</div>
        <div className="hidden flex-none items-center gap-2 xl:flex">
          <LangSwitch />
          <CurrencySwitch />
          <AccountButton />
        </div>
        <div className="flex flex-none items-center gap-2 xl:hidden">
          <AccountButton compact />
          <MobileMenu>
            <div className="flex flex-col">{NAV.map((n) => link(n, true))}</div>
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-navy-3 px-1 pt-3">
              <LangSwitch />
              <CurrencySwitch />
            </div>
          </MobileMenu>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto mt-12 max-w-6xl px-4 pb-10 text-center text-sm text-ink-3">
      <p className="font-display text-base font-bold text-navy">{COMPANY.brand}</p>
      <p className="mt-0.5 text-ink-2">{COMPANY.tagline}</p>
      <nav aria-label="Footer" className="mt-4 flex flex-wrap justify-center gap-x-1 [&>a]:inline-flex [&>a]:min-h-10 [&>a]:items-center [&>a]:px-2.5 [&>a:hover]:text-navy">
        <Link href="/courses"><T hi="Courses" en="Courses" /></Link>
        <Link href="/brochure"><T hi="Brochure" en="Brochure" /></Link>
        <Link href="/affiliate"><T hi="Affiliate" en="Affiliate" /></Link>
        <Link href="/contact"><T hi="Contact" en="Contact" /></Link>
        <a href={COMPANY.mainSite}>Techy Recruit</a>
      </nav>
      <p className="mt-1">
        <a href={`mailto:${COMPANY.email}`} className="hover:text-navy">{COMPANY.email}</a>
        <span aria-hidden="true"> · </span>
        <a href={COMPANY.phoneHref} className="whitespace-nowrap hover:text-navy">{COMPANY.phone}</a>
      </p>
      <div className="mx-auto mt-6 max-w-3xl border-t border-[#E2E4EE] pt-5 text-xs leading-relaxed">
        <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-4 gap-y-1 [&>a:hover]:text-navy">
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/refund">Refunds</Link>
          <Link href="/legal/delivery">Delivery</Link>
        </nav>
        <p className="mt-3">
          © {year} {COMPANY.brand}, a unit of {COMPANY.legalName}.{" "}
          <T
            hi="Course titles mein AWS, Microsoft, Google jaise vendors ka naam sirf skill batane ke liye hai; hum unse affiliated nahi. Certificates company ke skill certificates hain."
            en="Vendor names in course titles (AWS, Microsoft, Google and others) only describe the skills; we are not affiliated with them. Certificates are company-issued skill certificates."
          />
        </p>
      </div>
    </footer>
  );
}
