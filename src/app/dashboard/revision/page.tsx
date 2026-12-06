import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { RevisionDeck } from "@/components/learn/RevisionDeck";
import { Protect } from "@/components/learn/Protect";
import { T } from "@/components/T";
import { fmtDate } from "@/lib/dates";
import { STUDENT_NAV } from "../nav";

export const metadata: Metadata = { title: "Revision cards", robots: { index: false } };
export const dynamic = "force-dynamic";

const DAILY_LIMIT = 20;

export default async function RevisionPage() {
  const user = await requireUser("/dashboard/revision");
  const now = new Date();
  // Only courses the student can still open (expired content stays locked).
  const activeNums = isStaff(user)
    ? null
    : (await prisma.entitlement.findMany({ where: { userId: user.id, status: "ACTIVE", startAt: { lte: now }, expiryAt: { gt: now } }, select: { courseNum: true } })).map((e) => e.courseNum);
  const courseFilter = activeNums ? { lesson: { module: { course: { num: { in: activeNums } } } } } : {};

  const [due, total, next] = await Promise.all([
    prisma.revisionCard.findMany({
      where: { userId: user.id, dueAt: { lte: now }, question: courseFilter },
      include: { question: { include: { lesson: { select: { module: { select: { course: { select: { title: true } } } } } } } } },
      orderBy: [{ box: "asc" }, { dueAt: "asc" }],
      take: DAILY_LIMIT,
    }),
    prisma.revisionCard.count({ where: { userId: user.id } }),
    prisma.revisionCard.findFirst({ where: { userId: user.id, dueAt: { gt: now } }, orderBy: { dueAt: "asc" } }),
  ]);
  const cards = due.map(({ question: q }) => ({
    id: q.id, textHi: q.textHi, textEn: q.textEn, optionsHi: q.optionsHi, optionsEn: q.optionsEn,
    explainHi: q.explainHi, explainEn: q.explainEn, courseTitle: q.lesson.module.course.title,
  }));

  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/revision" title="Revision cards"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      <Protect />
      <div className="protected max-w-2xl">
        <p className="text-sm text-ink-2">
          <T
            hi="Har lesson ke check sawaal yahan revision cards ban jaate hain. Sahi jawab wala card 1, 3, 7, 21 aur 60 din ke gap pe wapas aata hai; galat wala kal. Roz 5 minute = lambe samay tak yaad."
            en="Each lesson's check questions become revision cards here. A card you get right comes back after 1, 3, 7, 21 and 60 days; a wrong one comes back tomorrow. Five minutes a day keeps it for the long run."
          />
        </p>
        <div className="mt-5">
          {cards.length > 0 ? (
            <RevisionDeck cards={cards} />
          ) : (
            <div className="card p-6">
              <p className="font-semibold">
                {total === 0
                  ? <T hi="Abhi koi card nahi hai." en="No cards yet." />
                  : <T hi="Aaj ke saare cards ho gaye!" en="You're done for today!" />}
              </p>
              <p className="mt-1 text-sm text-ink-2">
                {total === 0
                  ? <T hi="Koi lesson padho aur uske end ke check sawaal karo; woh yahan aa jayenge." en="Read a lesson and answer its check questions; they'll show up here." />
                  : next && <T hi={`Agla card ${fmtDate(next.dueAt)} ko aayega.`} en={`Your next card is due on ${fmtDate(next.dueAt)}.`} />}
              </p>
              <Link href="/dashboard" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-navy px-4 text-sm font-bold text-white no-underline"><T hi="Dashboard" en="Dashboard" /></Link>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
