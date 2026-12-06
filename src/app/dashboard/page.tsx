import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { creditsLeft, extendableOrders } from "@/lib/orders";
import { extensionOptions } from "@/lib/extensions";
import { paymentsEnabled } from "@/lib/razorpay";
import ExtendAccess from "./ExtendAccess";
import { AppShell, StatCard } from "@/components/AppShell";
import { byNum, getCategory } from "@/data/courses";
import { STUDENT_NAV } from "./nav";
import { fmtDate } from "@/lib/dates";
import { inr } from "@/lib/pricing";
import { pathUpgradeOffers } from "@/lib/upgrade";

export const metadata: Metadata = { title: "My dashboard", robots: { index: false } };

const fmt = fmtDate;

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ denied?: string; paid?: string; picked?: string; extended?: string }> }) {
  const user = await requireUser("/dashboard");
  const { denied, paid, picked, extended } = await searchParams;
  const now = new Date();

  const [entitlements, certificates, credits, orders, offers] = await Promise.all([
    prisma.entitlement.findMany({ where: { userId: user.id }, orderBy: { expiryAt: "desc" } }),
    prisma.certificate.count({ where: { userId: user.id, status: "valid" } }),
    creditsLeft(user.id),
    prisma.order.findMany({ where: { userId: user.id, status: "PAID" }, orderBy: { createdAt: "desc" }, include: { plan: true } }),
    pathUpgradeOffers(user.id),
  ]);
  const canPay = paymentsEnabled() || isStaff(user);
  const extendable = canPay ? await extendableOrders(user.id) : [];
  const dueCards = await prisma.revisionCard.count({ where: { userId: user.id, dueAt: { lte: now } } });
  // One card per course: renewals and upgrades stack extra entitlement rows, so
  // keep the row that runs longest. A course that is active is never "expired".
  const latestPerCourse = (rows: typeof entitlements) => {
    const m = new Map<number, (typeof entitlements)[number]>();
    for (const e of rows) if (!m.has(e.courseNum) || e.expiryAt > m.get(e.courseNum)!.expiryAt) m.set(e.courseNum, e);
    return [...m.values()].sort((x, y) => y.expiryAt.getTime() - x.expiryAt.getTime());
  };
  const active = latestPerCourse(entitlements.filter((e) => e.status === "ACTIVE" && e.expiryAt > now));
  const activeNums = new Set(active.map((e) => e.courseNum));
  // Lesson progress per course, and the lesson to resume.
  const nums = active.map((e) => e.courseNum);
  const lessonRows = nums.length
    ? await prisma.lesson.findMany({ where: { module: { course: { num: { in: nums } } } }, select: { id: true, title: true, module: { select: { course: { select: { num: true, slug: true } } } } } })
    : [];
  const progRows = lessonRows.length
    ? await prisma.progress.findMany({ where: { userId: user.id, lessonId: { in: lessonRows.map((l) => l.id) } } })
    : [];
  const lessonById = new Map(lessonRows.map((l) => [l.id, l]));
  const perCourse = new Map<number, { total: number; done: number }>();
  for (const l of lessonRows) {
    const p = perCourse.get(l.module.course.num) ?? { total: 0, done: 0 };
    p.total += 1;
    perCourse.set(l.module.course.num, p);
  }
  for (const p of progRows) if (p.completedAt) perCourse.get(lessonById.get(p.lessonId)!.module.course.num)!.done += 1;
  const lastSeen = progRows.filter((p) => p.lastViewedAt).sort((a, b) => b.lastViewedAt!.getTime() - a.lastViewedAt!.getTime())[0];
  const resume = lastSeen ? lessonById.get(lastSeen.lessonId) : undefined;
  const slugOf = (n: number) => byNum(n)?.slug;
  // Admins and staff can open every course that has lessons, without paying.
  const staffCourses = isStaff(user)
    ? await prisma.course.findMany({
        where: { modules: { some: { lessons: { some: {} } } } },
        orderBy: { num: "asc" },
        select: { num: true, slug: true, title: true, status: true, modules: { select: { _count: { select: { lessons: true } } } } },
      })
    : [];
  const expired = latestPerCourse(entitlements.filter((e) => !(e.status === "ACTIVE" && e.expiryAt > now) && !activeNums.has(e.courseNum)));

  return (
    <AppShell
      user={user}
      nav={STUDENT_NAV}
      active="/dashboard"
      title={`Namaste, ${user.name.split(" ")[0]}`}
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}
    >
      {paid && (
        <p role="status" className="mb-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">
          Payment ho gaya! Aapka course neeche unlock ho gaya hai. GST invoice neeche "Payments aur invoices" mein hai.
        </p>
      )}
      {picked && (
        <p role="status" className="mb-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Course unlock ho gaya! Neeche My courses mein dekho.</p>
      )}
      {credits > 0 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-coral-tint px-5 py-4">
          <p className="text-sm"><strong className="font-display text-lg">{credits} course credits</strong> bache hain. Apni pasand ke courses unlock karo.</p>
          <Link href="/dashboard/choose" className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white no-underline">Courses chuno</Link>
        </div>
      )}
      {dueCards > 0 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EEF0F8] px-5 py-4">
          <p className="text-sm"><strong className="font-display text-lg">{dueCards} revision cards</strong> aaj ke liye. 5 minute mein karo, yaad pakka hogi.</p>
          <Link href="/dashboard/revision" className="inline-flex min-h-11 items-center rounded-xl bg-navy px-4 text-sm font-bold text-white no-underline">Revision karo</Link>
        </div>
      )}
      {offers.slice(0, 1).map((o) => (
        <div key={o.pathSlug} className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] px-5 py-4">
          <p className="text-sm text-[#14532D]">
            <strong>Poora {o.pathName} Career Course lo.</strong> {o.fromLabel} ka paisa adjust ho jayega, sirf <strong>{inr(o.payable, o.payable % 1 ? 2 : 0)}</strong> aur do (GST shamil, 1 saal access).
            <span className="block text-xs text-ink-3">Offer {fmt(o.validTill)} tak{offers.length > 1 ? ` · ${offers.length - 1} aur Career Course pe bhi yeh offer hai (Career Courses page se lo)` : ""}</span>
          </p>
          <Link href={`/checkout?plan=career_path&path=${o.pathSlug}`} className="inline-flex min-h-11 items-center rounded-xl bg-navy px-4 text-sm font-bold text-white no-underline">Career Course upgrade karo</Link>
        </div>
      ))}
      {denied && (
        <p role="alert" className="mb-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">
          Us page ka access aapke account ke paas nahi hai.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active courses" value={active.length} />
        <StatCard label="Certificates" value={certificates} />
        <StatCard label="Expired / locked" value={expired.length} hint="Renew karke wapas unlock karo" />
      </div>

      {resume && (
        <Link href={`/learn/${resume.module.course.slug}/${resume.id}`} className="card mt-6 flex flex-wrap items-center justify-between gap-3 p-5 no-underline">
          <div>
            <p className="text-xs font-semibold text-ink-3">Wahin se continue karo</p>
            <p className="mt-1 font-display text-lg font-bold text-navy">{resume.title}</p>
            <p className="text-sm text-ink-2">{byNum(resume.module.course.num)?.title}</p>
          </div>
          <span className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-5 text-sm font-bold text-white">Continue</span>
        </Link>
      )}

      {staffCourses.length > 0 && (
        <section className="card mt-6 p-5">
          <h2 className="font-display text-lg font-bold">Saare courses (admin access, bina payment)</h2>
          <p className="mt-1 text-sm text-ink-2">Admin aur staff har course khol sakte hain, chahe Draft ho. Yeh students ko nahi dikhta.</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {staffCourses.map((c) => (
              <li key={c.num} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">#{c.num} {c.title}</p>
                  <p className="text-xs text-ink-3">
                    {c.modules.reduce((n, m) => n + m._count.lessons, 0)} lessons · {c.status === "PUBLISHED" ? "Published" : c.status === "DRAFT" ? "Draft" : "Archived"}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link href={`/learn/${c.slug}`} className="inline-flex min-h-10 items-center rounded-lg bg-navy px-3 text-sm font-bold text-white">Kholo</Link>
                  <Link href={`/test/${c.slug}`} className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 px-3 text-sm font-semibold">Test</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 className="mt-8 font-display text-lg font-bold">My courses</h2>
      {active.length === 0 ? (
        <div className="card mt-3 p-6">
          <p className="font-semibold">Abhi koi course active nahi hai.</p>
          <p className="mt-1 text-sm text-ink-2">
            Course khareedte hi woh yahan turant unlock ho jayega. Har plan mein free certificate milta hai.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/courses" className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 font-bold text-white no-underline">
              Courses dekho
            </Link>
            <Link href="/pricing" className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-white px-4 font-semibold text-navy no-underline">
              Pricing
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {active.map((e) => {
            const c = byNum(e.courseNum);
            const cat = c ? getCategory(c.category) : undefined;
            return (
              <Link key={e.id} href={`/learn/${slugOf(e.courseNum)}`} className="card block p-5 text-navy no-underline transition-shadow hover:shadow-md">
                {cat && <span className="text-xs font-semibold" style={{ color: cat.text }}>{cat.name}</span>}
                <h3 className="mt-1 font-display text-lg font-bold">{c?.title ?? `Course ${e.courseNum}`}</h3>
                <p className="mt-1 text-sm text-ink-2">Access {fmt(e.expiryAt)} tak</p>
                {(() => {
                  const p = perCourse.get(e.courseNum);
                  if (!p) return <p className="mt-3 text-xs text-ink-3">Lessons jald aa rahe hain.</p>;
                  const pct = Math.round((p.done / p.total) * 100);
                  return (
                    <div className="mt-3">
                      <div className="h-2 overflow-hidden rounded-full bg-page"><div className="h-full bg-coral-dark" style={{ width: `${pct}%` }} /></div>
                      <p className="mt-1 text-xs text-ink-3">{p.done} / {p.total} lessons · {pct}%</p>
                    </div>
                  );
                })()}
              </Link>
            );
          })}
        </div>
      )}

      {expired.length > 0 && (
        <>
          <h2 className="mt-8 font-display text-lg font-bold">Expired / locked</h2>
          <ul className="card mt-3 divide-y divide-slate-100">
            {expired.map((e) => (
              <li key={e.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                <span>{byNum(e.courseNum)?.title ?? `Course ${e.courseNum}`}</span>
                <span className="text-ink-3">{e.status === "ACTIVE" ? `Expired ${fmt(e.expiryAt)}` : e.status}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {extended && (
        <p role="status" className="mt-6 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] px-5 py-4 text-sm text-[#166534]">
          Payment ho gaya! Aapka learning access badh gaya hai. Progress, notes, tests aur certificates waise hi hain. Invoice neeche hai.
        </p>
      )}
      {extendable.length > 0 && (
        <section id="extend" className="scroll-mt-4">
          <h2 className="mt-8 font-display text-lg font-bold">Learning access badhao</h2>
          <p className="mt-1 text-sm text-ink-2">Optional: apne plan ka access 6 mahine, 1 saal ya 2 saal badhao. Naya time current expiry ke baad judta hai.</p>
          <ul className="card mt-3 divide-y divide-slate-100">
            {extendable.map((o) => (
              <ExtendAccess
                key={o.orderId}
                orderId={o.orderId}
                label={`${o.planName} · ${o.label}`}
                options={extensionOptions(o.planCode, o.qty)}
                currentExpiry={o.currentExpiry!.toISOString()}
                initialState={user.state ?? ""}
              />
            ))}
          </ul>
        </section>
      )}
      {orders.length > 0 && (
        <>
          <h2 className="mt-8 font-display text-lg font-bold">Payments aur invoices</h2>
          <ul className="card mt-3 divide-y divide-slate-100">
            {orders.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
                <span>{fmt(o.invoiceDate ?? o.createdAt)} · {o.plan.name}{o.extendsOrderId ? ` · access extension +${o.extensionMonths}m` : o.extensionMonths > 0 ? ` + ${o.extensionMonths}m extension` : ""} · ₹{o.total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                {o.invoiceNo && <Link href={`/invoice/${o.id}`} className="font-semibold text-coral-text">Invoice {o.invoiceNo}</Link>}
              </li>
            ))}
          </ul>
        </>
      )}
    </AppShell>
  );
}
