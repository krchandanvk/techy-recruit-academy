import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { T } from "@/components/T";
import { byNum, CAREER_PATHS } from "@/data/courses";
import { STUDENT_NAV } from "../nav";

export const metadata: Metadata = { title: "Certificates", robots: { index: false } };
export const dynamic = "force-dynamic";

const fmt = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function CertificatesPage() {
  const user = await requireUser("/dashboard/certificates");
  const now = new Date();
  const [certs, ents, attempts] = await Promise.all([
    prisma.certificate.findMany({ where: { userId: user.id }, orderBy: { issuedAt: "desc" } }),
    prisma.entitlement.findMany({ where: { userId: user.id, status: "ACTIVE", expiryAt: { gt: now } } }),
    prisma.testAttempt.findMany({ where: { userId: user.id, submittedAt: { not: null } }, orderBy: { submittedAt: "desc" } }),
  ]);
  const certByCourse = new Map(certs.filter((c) => c.type === "COURSE" && c.status === "valid").map((c) => [c.courseNum, c]));
  // Staff can take any course's test (courses that have lessons), without buying it.
  const staffNums = isStaff(user)
    ? (await prisma.course.findMany({ where: { modules: { some: { lessons: { some: {} } } } }, select: { num: true } })).map((c) => c.num)
    : [];
  const activeNums = [...new Set([...ents.map((e) => e.courseNum), ...staffNums])].sort((a, b) => a - b).filter((n) => !certByCourse.has(n));
  const lastByCourse = new Map<number, (typeof attempts)[number]>();
  for (const a of attempts) if (!lastByCourse.has(a.courseNum)) lastByCourse.set(a.courseNum, a);

  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/certificates" title="Certificates"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      <section>
        <h2 className="font-display text-xl font-bold"><T hi="Mere certificates" en="My certificates" /></h2>
        {certs.length === 0 ? (
          <p className="card mt-3 max-w-2xl p-6 text-ink-2">
            <T
              hi="Abhi koi certificate nahi. Course ke saare lessons, module quizzes (60%+) aur ek project poora karo, phir final test do. 60%+ pe certificate turant milega."
              en="No certificates yet. Finish a course's lessons, module quizzes (60%+) and one project, then take the final test. Score 60%+ and the certificate is issued instantly."
            />
          </p>
        ) : (
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {certs.map((c) => {
              const title = c.type === "CAREER_PATH" ? `${CAREER_PATHS.find((p) => p.slug === c.pathSlug)?.name ?? "Career"} Career Course` : byNum(c.courseNum!)?.title;
              return (
                <li key={c.id} className="card p-5">
                  <p className="text-xs font-semibold text-coral-text">{c.type === "CAREER_PATH" ? "Career Course certificate" : "Course certificate"}{c.distinction ? " · With Distinction" : ""}</p>
                  <p className="mt-1 font-display text-lg font-bold">{title}</p>
                  <p className="mt-1 text-sm text-ink-2">{c.score}% · {fmt(c.issuedAt)} · <span className="font-mono">{c.id}</span></p>
                  {c.status !== "valid" ? (
                    <p className="mt-2 text-sm font-semibold text-[#991B1B]"><T hi="Revoked" en="Revoked" /></p>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a href={`/certificate/${c.id}/pdf`} download className="inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white">
                        <T hi="PDF download karo" en="Download PDF" />
                      </a>
                      <Link href={`/certificate/${c.id}`} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold">
                        <T hi="Dekho aur design chuno" en="View and pick design" />
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {activeNums.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold"><T hi="Final test" en="Final tests" /></h2>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {activeNums.map((n) => {
              const c = byNum(n);
              const last = lastByCourse.get(n);
              return (
                <li key={n} className="card flex flex-col p-5">
                  <p className="font-display text-lg font-bold">{c?.title}</p>
                  <p className="mt-1 text-sm text-ink-2">
                    {last ? <T hi={`Pichhla attempt: ${last.scorePercent}%`} en={`Last attempt: ${last.scorePercent}%`} /> : <T hi="Abhi tak koi attempt nahi" en="No attempts yet" />}
                  </p>
                  <Link href={`/test/${c?.slug}`} className="mt-3 inline-flex min-h-11 w-fit items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold hover:border-navy">
                    <T hi="Test ki shartein aur status dekho" en="See test conditions and status" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <p className="mt-8 max-w-2xl text-sm text-ink-3">
        <T
          hi="Har certificate pe unique ID aur QR code hota hai. Koi bhi academy.techyrecruit.com/verify pe ise check kar sakta hai."
          en="Every certificate has a unique ID and QR code. Anyone can check it at academy.techyrecruit.com/verify."
        />
      </p>
    </AppShell>
  );
}
