import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { creditsLeft } from "@/lib/orders";
import { AppShell } from "@/components/AppShell";
import { T } from "@/components/T";
import { CATEGORIES, COURSES } from "@/data/courses";
import { getReadyNums } from "@/lib/availability";
import { STUDENT_NAV } from "../nav";
import { chooseCourse } from "./actions";
import { fmtDate } from "@/lib/dates";
import { SubmitButton } from "@/components/SubmitButton";
import { quoteUpgrade } from "@/lib/upgrade";
import { inr } from "@/lib/pricing";

export const metadata: Metadata = { title: "Choose courses", robots: { index: false } };

const ERR: Record<string, { hi: string; en: string }> = {
  none: { hi: "Aapke credits khatam ho gaye. Aur courses ke liye naya plan lo ya All-Access pe upgrade karo.", en: "You have no credits left. Buy another plan or upgrade to All-Access for more courses." },
  already: { hi: "Yeh course aapke paas pehle se active hai.", en: "You already have this course." },
  retry: { hi: "Dobara try karo.", en: "Please try again." },
};

export default async function ChoosePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await requireUser("/dashboard/choose");
  const { error } = await searchParams;
  const now = new Date();
  const [left, active, nextCredit] = await Promise.all([
    creditsLeft(user.id),
    prisma.entitlement.findMany({ where: { userId: user.id, status: "ACTIVE", expiryAt: { gt: now } }, select: { courseNum: true } }),
    prisma.planCredit.findFirst({ where: { userId: user.id, expiryAt: { gt: now } }, orderBy: { expiryAt: "asc" } }),
  ]);
  const owned = new Set(active.map((a) => a.courseNum));
  const ready = new Set(await getReadyNums());
  const allPlan = left === 0 ? await prisma.plan.findUnique({ where: { code: "all_access" } }) : null;
  const allUp = allPlan ? await quoteUpgrade(user.id, allPlan, COURSES.map((c) => c.num)) : null;
  const fmt = fmtDate;

  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/choose" title="Courses chuno"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="font-display text-3xl font-bold">{left}</p>
          <p className="text-sm text-ink-2"><T hi="course credits bache hain" en="course credits left" /></p>
        </div>
        {nextCredit && left > 0 && (
          <p className="max-w-md text-sm text-ink-2">
            <T hi={`Jo course chunoge woh ${fmt(nextCredit.expiryAt)} tak khula rahega. Ek baar chuna hua course badla nahi ja sakta.`}
               en={`Courses you pick stay open until ${fmt(nextCredit.expiryAt)}. A picked course cannot be swapped later.`} />
          </p>
        )}
        {left === 0 && allUp && (
          <div className="flex flex-wrap items-center gap-3">
            <p className="max-w-sm text-sm text-ink-2">
              <T hi={`Credits khatam. Saare ${COURSES.length} courses lo: "${allUp.fromLabel}" ka paisa adjust hoga, sirf ${inr(allUp.price, allUp.price % 1 ? 2 : 0)} aur (GST shamil, 2 saal).`}
                 en={`Out of credits. Get all ${COURSES.length} courses: what you paid for "${allUp.fromLabel}" is adjusted, just ${inr(allUp.price, allUp.price % 1 ? 2 : 0)} more (incl. GST, 2 years).`} />
            </p>
            <Link href="/checkout?plan=all_access" className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">
              <T hi="All-Access upgrade" en="Upgrade to All-Access" />
            </Link>
          </div>
        )}
        {left === 0 && !allUp && (
          <Link href="/pricing" className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">
            <T hi="Aur courses lo" en="Get more courses" />
          </Link>
        )}
      </div>
      {error && ERR[error] && <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text"><T {...ERR[error]} /></p>}

      {CATEGORIES.map((cat) => (
        <section key={cat.id} className="mt-6">
          <h2 className="font-display text-lg font-bold">{cat.name}</h2>
          <ul className="mt-2 grid gap-2 md:grid-cols-2">
            {COURSES.filter((c) => c.category === cat.id).map((c) => (
              <li key={c.num} className="card flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <Link href={`/courses/${c.slug}`} className="font-semibold text-navy hover:text-coral-text">{c.title}</Link>
                  <p className="text-xs text-ink-3">{c.level} · {c.weeks} <T hi="hafte" en="weeks" /></p>
                </div>
                {owned.has(c.num) ? (
                  <span className="shrink-0 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]"><T hi="Aapke paas hai" en="Owned" /></span>
                ) : !ready.has(c.num) ? (
                  <span className="shrink-0 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#92400E]"><T hi="Jald aa raha hai" en="Coming soon" /></span>
                ) : (
                  <form action={chooseCourse}>
                    <input type="hidden" name="num" value={c.num} />
                    <SubmitButton disabled={left === 0} className="min-h-10 shrink-0 rounded-xl bg-navy px-3 text-xs font-bold text-white disabled:opacity-40">
                      <T hi="Chuno (1 credit)" en="Pick (1 credit)" />
                    </SubmitButton>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </AppShell>
  );
}
