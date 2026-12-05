import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { COMPANY } from "@/lib/company";
import { fmtDate } from "@/lib/dates";

/**
 * Reminder emails (PRD Phase 5), sent by the daily cron.
 *
 *   expiry   – 7, 3, 1 and 0 days before a course's access ends
 *   inactive – 2, 5 and 10 days after the last lesson opened (resets when they study)
 *   daily    – for learners who set a reminder time and haven't studied today
 *
 * At most one reminder email per learner per run (expiry > inactive > daily).
 * Every sent email is logged in ReminderLog with a unique key, so a re-run never repeats one.
 * Learners turn these off in their profile or with the one-click link in every email.
 * Payment, invoice and account emails are not affected by the opt-out.
 */

export const EXPIRY_DAYS = [7, 3, 1, 0];
export const INACTIVE_DAYS = [2, 5, 10];
const TZ = "Asia/Kolkata";

/** YYYY-MM-DD in India time */
export const istDay = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ });
/** Whole calendar days (India time) from a to b */
export const istDiff = (a: Date, b: Date) =>
  Math.round((Date.parse(istDay(b)) - Date.parse(istDay(a))) / 86_400_000);
const istHour = (d: Date) => Number(d.toLocaleString("en-GB", { timeZone: TZ, hour: "2-digit", hour12: false }));

// ---------- one-click unsubscribe ----------

const linkSecret = () => process.env.EMAIL_LINK_SECRET || process.env.CRON_SECRET || "";

export function unsubToken(userId: string) {
  return createHmac("sha256", linkSecret()).update(`unsub:${userId}`).digest("base64url").slice(0, 32);
}

export function checkUnsubToken(userId: string, token: string) {
  if (!linkSecret() || !userId || !token) return false;
  const a = Buffer.from(unsubToken(userId));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const unsubUrl = (userId: string) =>
  `${COMPANY.academyUrl}/unsubscribe?u=${encodeURIComponent(userId)}&t=${unsubToken(userId)}`;

// ---------- planning ----------

type Course = { num: number; slug: string; title: string };
export type PlannedReminder = {
  userId: string;
  email: string;
  name: string;
  english: boolean;
  kind: "expiry" | "inactive" | "daily";
  keys: string[];
  courses: (Course & { expiryAt: Date; daysLeft?: number })[];
  idleDays?: number;
};

export async function planReminders(now = new Date(), opts: { hourly?: boolean } = {}): Promise<PlannedReminder[]> {
  const ents = await prisma.entitlement.findMany({
    where: { status: "ACTIVE", expiryAt: { gt: now }, user: { emailReminders: true } },
    select: {
      id: true, userId: true, courseNum: true, startAt: true, expiryAt: true,
      user: { select: { id: true, email: true, name: true, languagePref: true, reminderTime: true } },
    },
  });
  if (!ents.length) return [];

  const userIds = [...new Set(ents.map((e) => e.userId))];
  const [courses, activity, logs, lastLesson] = await Promise.all([
    prisma.course.findMany({ where: { num: { in: [...new Set(ents.map((e) => e.courseNum))] } }, select: { num: true, slug: true, title: true } }),
    prisma.progress.groupBy({ by: ["userId"], where: { userId: { in: userIds } }, _max: { lastViewedAt: true, completedAt: true } }),
    prisma.reminderLog.findMany({ where: { userId: { in: userIds }, sentAt: { gte: new Date(now.getTime() - 40 * 86_400_000) } }, select: { userId: true, key: true } }),
    prisma.progress.findMany({
      where: { userId: { in: userIds }, lastViewedAt: { not: null } },
      orderBy: { lastViewedAt: "desc" },
      distinct: ["userId"],
      select: { userId: true, lesson: { select: { module: { select: { course: { select: { num: true } } } } } } },
    }),
  ]);
  const recentCourse = new Map(lastLesson.map((p) => [p.userId, p.lesson.module.course.num]));
  const courseBy = new Map(courses.map((c) => [c.num, c]));
  const lastBy = new Map(activity.map((a) => {
    const t = Math.max(a._max.lastViewedAt?.getTime() ?? 0, a._max.completedAt?.getTime() ?? 0);
    return [a.userId, t ? new Date(t) : null];
  }));
  const sent = new Set(logs.map((l) => `${l.userId}|${l.key}`));
  const today = istDay(now);

  const byUser = new Map<string, typeof ents>();
  for (const e of ents) byUser.set(e.userId, [...(byUser.get(e.userId) ?? []), e]);

  const out: PlannedReminder[] = [];
  for (const [userId, list] of byUser) {
    const u = list[0].user;
    const base = { userId, email: u.email, name: u.name.split(" ")[0] || u.name, english: u.languagePref === "english" };
    const started = list.filter((e) => e.startAt <= now && courseBy.has(e.courseNum));
    if (!started.length) continue;
    const fresh = (key: string) => !sent.has(`${userId}|${key}`);

    // 1. expiry
    const expiring = started
      .map((e) => ({ e, d: istDiff(now, e.expiryAt) }))
      .filter(({ e, d }) => EXPIRY_DAYS.includes(d) && fresh(`expiry-${d}-${e.id}`))
      // access already extended (upgrade or renewal) → no expiry warning
      .filter(({ e }) => !list.some((o) => o.id !== e.id && o.courseNum === e.courseNum && o.expiryAt > e.expiryAt && o.startAt <= e.expiryAt));
    if (expiring.length) {
      out.push({
        ...base, kind: "expiry",
        keys: expiring.map(({ e, d }) => `expiry-${d}-${e.id}`),
        courses: expiring.map(({ e, d }) => ({ ...courseBy.get(e.courseNum)!, expiryAt: e.expiryAt, daysLeft: d })),
      });
      continue;
    }

    // the course they studied last goes first (it's the one the email links to)
    const rc = recentCourse.get(userId);
    const cs = started
      .map((e) => ({ ...courseBy.get(e.courseNum)!, expiryAt: e.expiryAt }))
      .filter((c, i, a) => a.findIndex((x) => x.num === c.num) === i)
      .sort((a, b) => Number(b.num === rc) - Number(a.num === rc));
    const last = lastBy.get(userId) ?? new Date(Math.min(...started.map((e) => e.startAt.getTime())));

    // 2. inactivity
    const idle = istDiff(last, now);
    const inKey = `inactive-${idle}-${istDay(last)}`;
    if (INACTIVE_DAYS.includes(idle) && fresh(inKey)) {
      out.push({ ...base, kind: "inactive", keys: [inKey], courses: cs, idleDays: idle });
      continue;
    }

    // 3. daily study reminder (only for learners who chose a time)
    if (!u.reminderTime || istDay(last) === today) continue;
    if (opts.hourly && Number(u.reminderTime.slice(0, 2)) !== istHour(now)) continue;
    const dKey = `daily-${today}`;
    if (fresh(dKey)) out.push({ ...base, kind: "daily", keys: [dKey], courses: cs });
  }
  return out;
}

// ---------- the emails ----------

const url = (p: string) => `${COMPANY.academyUrl}${p}`;

function reminderBody(r: PlannedReminder) {
  const en = r.english;
  const first = r.courses[0];
  const foot = en
    ? `Don't want reminder emails? Turn them off: ${unsubUrl(r.userId)}`
    : `Reminder emails nahi chahiye? Yahan band karo: ${unsubUrl(r.userId)}`;

  if (r.kind === "expiry") {
    const lines = r.courses.map((c) => {
      const when = c.daysLeft === 0 ? (en ? "today" : "aaj") : en ? `in ${c.daysLeft} day${c.daysLeft === 1 ? "" : "s"} (${fmtDate(c.expiryAt)})` : `${c.daysLeft} din mein (${fmtDate(c.expiryAt)})`;
      return en ? `${c.title}: access ends ${when}.` : `${c.title}: access ${when} khatam hoga.`;
    });
    const soonest = Math.min(...r.courses.map((c) => c.daysLeft ?? 99));
    return {
      subject: soonest === 0
        ? (en ? "Last day of your course access" : "Aaj course access ka aakhri din hai")
        : en ? `Your course access ends in ${soonest} day${soonest === 1 ? "" : "s"}` : `Course access ${soonest} din mein khatam hoga`,
      body: {
        heading: en ? `${r.name}, finish strong` : `${r.name}, course poora kar lo`,
        lines: [
          ...lines,
          en ? "Finish the remaining lessons and take the final test to earn your certificate before access ends."
             : "Bache hue lessons poore karo aur final test do, taaki access khatam hone se pehle certificate mil jaye.",
        ],
        cta: { label: en ? "Continue learning" : "Padhai jaari rakho", href: url(`/learn/${first.slug}`) },
        foot,
      },
    };
  }

  if (r.kind === "inactive") {
    const d = r.idleDays ?? 2;
    const lines = en
      ? [d >= 10 ? `It's been ${d} days. Your course is still waiting for you.` : `You haven't studied for ${d} days.`, `Just 15 minutes today on ${first.title} keeps your streak going.`]
      : [d >= 10 ? `${d} din ho gaye. Aapka course abhi bhi aapka intezaar kar raha hai.` : `${d} din se padhai nahi hui.`, `Aaj sirf 15 minute ${first.title} pe do, aadat bani rahegi.`];
    return {
      subject: en ? (d >= 10 ? "We miss you at Techy Recruit Academy" : "15 minutes today?") : d >= 10 ? "Wapas aao, course aapka intezaar kar raha hai" : "Aaj 15 minute padhai?",
      body: { heading: en ? `Hi ${r.name}` : `Namaste ${r.name}`, lines, cta: { label: en ? "Open my course" : "Course kholo", href: url(`/learn/${first.slug}`) }, foot },
    };
  }

  return {
    subject: en ? "Your 15 minutes for today" : "Aaj ke 15 minute",
    body: {
      heading: en ? `${r.name}, time to study` : `${r.name}, padhai ka time`,
      lines: en
        ? [`Pick up ${first.title} where you left off. One lesson today is enough.`]
        : [`${first.title} wahin se shuru karo jahan chhoda tha. Aaj ek lesson kaafi hai.`],
      cta: { label: en ? "Start today's lesson" : "Aaj ka lesson shuru karo", href: url(`/learn/${first.slug}`) },
      foot: en ? `You chose this daily reminder. Change the time or turn it off in your profile, or here: ${unsubUrl(r.userId)}`
               : `Yeh daily reminder aapne profile mein chuna tha. Time badlo ya band karo profile mein, ya yahan: ${unsubUrl(r.userId)}`,
    },
  };
}

export function renderReminder(r: PlannedReminder) {
  return reminderBody(r);
}

/** Plan and send. Claims each key before sending, so two overlapping runs can't double-send. */
export async function runReminders(now = new Date(), opts: { hourly?: boolean; limit?: number; dryRun?: boolean } = {}) {
  const plan = await planReminders(now, opts);
  const limit = opts.limit ?? 400;
  const counts = { planned: plan.length, sent: 0, failed: 0, skipped: 0, expiry: 0, inactive: 0, daily: 0 };
  if (opts.dryRun) {
    for (const r of plan) counts[r.kind]++;
    return counts;
  }
  for (const r of plan.slice(0, limit)) {
    const claimed = await prisma.reminderLog.createMany({
      data: r.keys.map((key) => ({ userId: r.userId, kind: r.kind, key })),
      skipDuplicates: true,
    });
    if (claimed.count !== r.keys.length) {
      // another run already claimed (some of) these keys
      counts.skipped++;
      continue;
    }
    const { subject, body } = reminderBody(r);
    const ok = await sendEmail(r.email, subject, body, {
      "List-Unsubscribe": `<${COMPANY.academyUrl}/api/unsubscribe?u=${encodeURIComponent(r.userId)}&t=${unsubToken(r.userId)}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    });
    if (ok) {
      counts.sent++;
      counts[r.kind]++;
    } else {
      counts.failed++;
      await prisma.reminderLog.deleteMany({ where: { userId: r.userId, key: { in: r.keys } } });
    }
  }
  counts.skipped += Math.max(0, plan.length - limit);
  return counts;
}
