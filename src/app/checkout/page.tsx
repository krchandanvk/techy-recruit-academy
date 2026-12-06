import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { parseCourseSlugs, resolvePurchase } from "@/lib/orders";
import { purchaseAllowed } from "@/lib/availability";
import { paymentsEnabled } from "@/lib/razorpay";
import { quoteUpgrade } from "@/lib/upgrade";
import { availableDiscount } from "@/lib/referrals";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { T } from "@/components/T";
import { byNum } from "@/data/courses";
import CheckoutForm from "./CheckoutForm";
import { extensionOptions } from "@/lib/extensions";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

// Plan codes (pricing v2). Old links (path, all, pick3, pick5) still land on the matching new plan.
const PLAN_CODE: Record<string, string> = {
  single: "single", career_path: "career_path", path: "career_path",
  pick_10: "pick_10", pick3: "pick_10", pick5: "pick_10", all_access: "all_access", all: "all_access",
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; course?: string; courses?: string; path?: string; d?: string }>;
}) {
  const sp = await searchParams;
  const code = PLAN_CODE[sp.plan ?? ""];
  if (!code) notFound();
  // Plans that need a choice first send the buyer to pick it.
  if (code === "career_path" && !sp.path) redirect("/career-courses");
  const courseSlugs = parseCourseSlugs(sp.courses);
  if (code === "single" && !sp.course && !courseSlugs.length) redirect("/courses");
  const qs = new URLSearchParams(Object.entries(sp).filter(([, v]) => v) as [string, string][]).toString();
  const user = await requireUser(`/checkout?${qs}`);

  if (!paymentsEnabled() && !isStaff(user)) {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto max-w-2xl px-4">
          <div className="card mt-10 p-8 text-center">
            <h1 className="font-display text-2xl font-bold"><T hi="Enrollment launch pe khulega" en="Enrollment opens at launch" /></h1>
            <p className="mt-2 text-ink-2"><T hi="Aapka account ban gaya hai. Launch hote hi hum aapko email karenge." en="Your account is ready. We will email you as soon as we launch." /></p>
            <Link href="/dashboard" className="mt-5 inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white">
              <T hi="Dashboard pe jao" en="Go to dashboard" />
            </Link>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  const r = await resolvePurchase({ planCode: code, courseSlug: sp.course, courseSlugs, pathSlug: sp.path });
  if (!r) notFound();
  if (!(await purchaseAllowed(r.plan.type, r.courseNums, r.pathSlug))) {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto max-w-xl px-4">
          <div className="card mt-10 p-6">
            <h1 className="font-display text-2xl font-bold"><T hi="Yeh abhi available nahi hai" en="Not available yet" /></h1>
            <p className="mt-2 text-ink-2">
              <T hi="Isme ek ya zyada courses abhi ban rahe hain, isliye abhi khareed nahi sakte. Course page pe 'Launch pe batana' dabao, ready hote hi email aayega." en="One or more courses in this are still being built, so it can't be bought yet. Tap 'Notify me' on the course page and we'll email you when it's ready." />
            </p>
            <Link href="/courses" className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white"><T hi="Ready courses dekho" en="See ready courses" /></Link>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }
  const up = r.qty === 1 ? await quoteUpgrade(user.id, r.plan, r.courseNums) : null;
  const first = { label: r.label, courseNums: r.courseNums };
  const option = {
    code: r.plan.code, name: r.plan.name, months: r.plan.durationMonths + r.plan.bonusMonths, mrp: r.plan.mrp * r.qty, price: r.plan.floorPrice * r.qty,
    priceUsd: r.plan.priceUsd != null ? Math.round(r.plan.priceUsd * r.qty * 100) / 100 : null, qty: r.qty,
    upgrade: up ? { credit: up.credit, price: up.price, fromLabel: up.fromLabel, validTill: up.validTill.toISOString() } : null,
  };

  const now = new Date();
  const owned = await prisma.entitlement.findMany({
    where: { userId: user.id, courseNum: { in: first.courseNums }, status: "ACTIVE", expiryAt: { gt: now } },
    select: { courseNum: true, expiryAt: true },
  });
  // Access is counted from now, or (one course already active) from its current
  // expiry, matching how the order is fulfilled.
  const latestOwned = owned.reduce<Date | null>((d, e) => (!d || e.expiryAt > d ? e.expiryAt : d), null);
  const accessStart = first.courseNums.length === 1 && latestOwned ? latestOwned : now;
  const checkoutOption = {
    ...option,
    extensions: r.plan.gstInclusive ? extensionOptions(r.plan.code, r.qty) : [],
    accessStart: accessStart.toISOString(),
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4">
        <h1 className="mt-8 font-display text-3xl font-bold"><T hi="Checkout" en="Checkout" /></h1>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <section className="card p-6">
            <p className="text-sm text-ink-3"><T hi="Aap kharid rahe ho" en="You are buying" /></p>
            <h2 className="mt-1 font-display text-2xl font-bold">{first.label}</h2>
            {first.courseNums.length > 1 && first.courseNums.length <= 6 && (
              <ol className="mt-4 space-y-2 text-sm">
                {first.courseNums.map((n, i) => (
                  <li key={n} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral-tint text-xs font-bold text-coral-text">{i + 1}</span>
                    {byNum(n).title}
                  </li>
                ))}
              </ol>
            )}
            {first.courseNums.length === 0 && (
              <p className="mt-4 rounded-xl bg-page px-4 py-3 text-sm text-ink-2">
                <T
                  hi="Payment ke baad aapko course credits milenge. Dashboard mein 'Courses chuno' se apni pasand ke courses ek-ek karke unlock karo, plan ki poori avadhi tak."
                  en="After payment you get course credits. Use 'Choose courses' in your dashboard to unlock the courses you want, one by one, for the full plan period."
                />
              </p>
            )}
            {owned.length > 0 && (
              <p className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]">
                <T
                  hi={`Aapke paas inme se ${owned.length} course pehle se active hai. Naya plan purane access ke khatam hone ke baad se shuru hoga.`}
                  en={`You already have ${owned.length} of these courses active. The new plan starts when your current access ends.`}
                />
              </p>
            )}
            <ul className="mt-5 space-y-2 text-sm text-ink-2">
              <li><T hi="✓ Hinglish aur English lessons, quiz aur project" en="✓ Hinglish and English lessons, quizzes and project" /></li>
              <li><T hi="✓ Free certificate (final test 60%+)" en="✓ Free certificate (60%+ on the final test)" /></li>
              <li><T hi="✓ Payment ke turant baad dashboard mein access" en="✓ Access in your dashboard right after payment" /></li>
              <li><T hi="✓ GST invoice turant dashboard mein" en="✓ GST invoice instantly in your dashboard" /></li>
            </ul>
          </section>
          <CheckoutForm
            option={checkoutOption}
            hasReward={!!(await availableDiscount(user.id))}
            initialState={user.state ?? ""}
            courseSlug={sp.course ?? null}
            courseSlugs={courseSlugs}
            pathSlug={sp.path ?? null}
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
