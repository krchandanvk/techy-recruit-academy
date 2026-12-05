import "server-only";
import type { CertificateTemplate, User } from "@prisma/client";
import { prisma } from "@/lib/db";
import { isStaff } from "@/lib/auth";
import { CAREER_PATHS, byNum } from "@/data/courses";
import { addDays, courseAccess, courseProgress, flatLessons, loadCourse, type LoadedCourse } from "@/lib/learn";

/**
 * Final certificate test (PRD ST-14 to ST-18).
 * Unlock: plan active + every lesson complete + module quizzes average 60%+
 * + at least one project submitted + course weeks x 2 days since access began.
 * Each attempt: random questions from the course's question pool, options
 * shuffled, a timer, 60% to pass, unlimited attempts with 24 hours between
 * them. A pass issues one certificate per course (instantly); 80%+ with the
 * capstone submitted earns "With Distinction". Passing every course of a
 * Career Course issues the bonus Career Course certificate.
 */
export const TEST = {
  passPercent: 60,
  distinctionPercent: 80,
  maxQuestions: 30,
  minQuestions: 10,
  secondsPerQuestion: 60,
  graceSec: 120,
  cooldownHours: 24,
  quizAvgNeeded: 60,
} as const;

export const TEMPLATES: { id: CertificateTemplate; hi: string; en: string }[] = [
  { id: "CLASSIC", hi: "Classic Navy", en: "Classic Navy" },
  { id: "MODERN", hi: "Modern Coral", en: "Modern Coral" },
  { id: "MINIMAL", hi: "Minimal Clean", en: "Minimal Clean" },
  { id: "GOLD", hi: "Premium Gold", en: "Premium Gold" },
];

export type Check = { key: string; ok: boolean; hi: string; en: string };

export type Eligibility = {
  course: LoadedCourse;
  checks: Check[];
  ready: boolean;
  staffBypass: boolean;
  poolSize: number;
  cooldownUntil: Date | null;
  openAttemptId: string | null;
  certificateId: string | null;
  lastScore: number | null;
};

/** Everything the test page needs to know about one learner and one course. */
export async function testEligibility(user: User, slug: string): Promise<Eligibility | null> {
  const course = await loadCourse(slug);
  if (!course) return null;
  const lessons = flatLessons(course);
  const lessonIds = lessons.map((l) => l.id);
  const now = new Date();
  const staff = isStaff(user);

  const [{ access }, prog, quizRows, submissions, ents, attempts, cert, poolSize] = await Promise.all([
    courseAccess(user, course.num),
    courseProgress(user.id, lessonIds),
    prisma.moduleQuizAttempt.findMany({ where: { userId: user.id, moduleId: { in: course.modules.map((m) => m.id) } }, select: { moduleId: true, scorePercent: true } }),
    prisma.submission.findMany({ where: { userId: user.id, lessonId: { in: lessonIds }, NOT: { status: "redo" } }, select: { lessonId: true } }),
    prisma.entitlement.findMany({ where: { userId: user.id, courseNum: course.num }, orderBy: { startAt: "asc" } }),
    prisma.testAttempt.findMany({ where: { userId: user.id, courseNum: course.num }, orderBy: { startedAt: "desc" }, take: 5 }),
    prisma.certificate.findFirst({ where: { userId: user.id, type: "COURSE", courseNum: course.num, status: "valid" } }),
    prisma.lessonQuestion.count({ where: { lesson: { module: { courseId: course.id } } } }),
  ]);

  // Module quizzes: best score per module that has questions; a module never tried counts as 0.
  const quizModules = course.modules.filter((m) => m.lessons.some((l) => l._count.questions > 0));
  const best = new Map<string, number>();
  for (const r of quizRows) best.set(r.moduleId, Math.max(best.get(r.moduleId) ?? 0, r.scorePercent));
  const quizAvg = quizModules.length ? Math.round(quizModules.reduce((n, m) => n + (best.get(m.id) ?? 0), 0) / quizModules.length) : 100;

  const hasProject = lessons.some((l) => l.type === "task") ? submissions.length > 0 : true;
  const started = ents[0]?.startAt ?? null;
  const earliest = started ? addDays(started, byNum(course.num).weeks * 2) : null;

  const lastDone = attempts.find((a) => a.submittedAt);
  const cooldownUntil = lastDone && !lastDone.passed ? new Date(lastDone.submittedAt!.getTime() + TEST.cooldownHours * 3_600_000) : null;
  const open = attempts.find((a) => !a.submittedAt && a.startedAt.getTime() + (a.timeLimitSec + TEST.graceSec) * 1000 > now.getTime());

  const checks: Check[] = [
    { key: "plan", ok: access === "full", hi: "Plan active hai", en: "Your plan is active" },
    { key: "lessons", ok: prog.total > 0 && prog.done === prog.total, hi: `Saare lessons poore (${prog.done}/${prog.total})`, en: `All lessons complete (${prog.done}/${prog.total})` },
    { key: "quizzes", ok: quizAvg >= TEST.quizAvgNeeded, hi: `Module quizzes ka average ${TEST.quizAvgNeeded}%+ (abhi ${quizAvg}%)`, en: `Module quiz average ${TEST.quizAvgNeeded}%+ (now ${quizAvg}%)` },
    { key: "project", ok: hasProject, hi: "Kam se kam 1 project submit kiya", en: "At least 1 project submitted" },
    {
      key: "days",
      ok: staff || (earliest !== null && earliest <= now),
      hi: earliest ? `Course shuru hone ke ${byNum(course.num).weeks * 2} din baad (${earliest.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })} se)` : "Course access shuru ho",
      en: earliest ? `${byNum(course.num).weeks * 2} days after you started (from ${earliest.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })})` : "Course access has started",
    },
  ];
  const allOk = checks.every((c) => c.ok);
  const staffBypass = staff && !allOk;
  const enoughQuestions = poolSize >= TEST.minQuestions;
  const cooling = cooldownUntil !== null && cooldownUntil > now;

  return {
    course,
    checks,
    ready: (allOk || staff) && enoughQuestions && !cooling && !cert,
    staffBypass,
    poolSize,
    cooldownUntil: cooling ? cooldownUntil : null,
    openAttemptId: open?.id ?? null,
    certificateId: cert?.id ?? null,
    lastScore: lastDone?.scorePercent ?? null,
  };
}

const shuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Start (or resume) an attempt. Throws a short code when the learner may not start. */
export async function startAttempt(user: User, slug: string) {
  const e = await testEligibility(user, slug);
  if (!e) throw new Error("not_found");
  if (e.openAttemptId) return e.openAttemptId;
  if (!e.ready) throw new Error(e.certificateId ? "passed" : e.cooldownUntil ? "cooldown" : "locked");

  const pool = await prisma.lessonQuestion.findMany({ where: { lesson: { module: { courseId: e.course.id } } }, select: { id: true, optionsHi: true } });
  const picked = shuffle(pool).slice(0, TEST.maxQuestions);
  const optionOrders = picked.map((q) => shuffle(q.optionsHi.map((_, i) => i)));
  const attempt = await prisma.testAttempt.create({
    data: {
      userId: user.id,
      courseNum: e.course.num,
      questionIds: picked.map((q) => q.id),
      optionOrders,
      timeLimitSec: picked.length * TEST.secondsPerQuestion,
    },
  });
  return attempt.id;
}

/** Questions for an open attempt, options in the shown (shuffled) order, without answers. */
export async function loadAttempt(user: User, attemptId: string) {
  const a = await prisma.testAttempt.findUnique({ where: { id: attemptId } });
  if (!a || a.userId !== user.id) return null;
  const qs = await prisma.lessonQuestion.findMany({ where: { id: { in: a.questionIds } } });
  const byId = new Map(qs.map((q) => [q.id, q]));
  const orders = (a.optionOrders as number[][] | null) ?? [];
  const questions = a.questionIds.map((id, i) => {
    const q = byId.get(id);
    const order = orders[i] ?? q?.optionsHi.map((_, j) => j) ?? [];
    return {
      id,
      textHi: q?.textHi ?? "",
      textEn: q?.textEn ?? null,
      optionsHi: order.map((j) => q?.optionsHi[j] ?? ""),
      optionsEn: q?.optionsEn.length ? order.map((j) => q.optionsEn[j] ?? "") : [],
    };
  });
  const endsAt = new Date(a.startedAt.getTime() + a.timeLimitSec * 1000);
  return { attempt: a, questions, endsAt };
}

function newCertificateId(prefix: string) {
  const year = new Date().getFullYear();
  const n = String(Math.floor(10000 + Math.random() * 90000));
  return `TRA-${prefix}-${year}-${n}`;
}

async function uniqueCertificateId(prefix: string) {
  for (let i = 0; i < 8; i++) {
    const id = newCertificateId(prefix);
    if (!(await prisma.certificate.findUnique({ where: { id } }))) return id;
  }
  throw new Error("cert_id");
}

export type TestResult = {
  score: number;
  passed: boolean;
  correctCount: number;
  total: number;
  certificateId: string | null;
  distinction: boolean;
  pathCertificates: string[];
  weakLessons: { id: string; title: string }[];
  retryAt: string | null;
};

/**
 * Mark an attempt on the server. `shown` answers are indexes in the shuffled
 * order the learner saw; they are mapped back to the original options here.
 */
export async function submitAttempt(user: User, attemptId: string, shown: number[], blurCount: number): Promise<TestResult> {
  const a = await prisma.testAttempt.findUnique({ where: { id: attemptId } });
  if (!a || a.userId !== user.id) throw new Error("not_found");
  if (a.submittedAt) throw new Error("already_submitted");

  const now = new Date();
  const late = now.getTime() > a.startedAt.getTime() + (a.timeLimitSec + TEST.graceSec) * 1000;
  const orders = (a.optionOrders as number[][] | null) ?? [];
  const qs = await prisma.lessonQuestion.findMany({ where: { id: { in: a.questionIds } }, include: { lesson: { select: { id: true, title: true } } } });
  const byId = new Map(qs.map((q) => [q.id, q]));

  // After the time limit (plus grace) nothing counts: the attempt is marked as a fail.
  const original = a.questionIds.map((_, i) => {
    const s = late ? -1 : Number.isInteger(shown[i]) ? shown[i] : -1;
    const order = orders[i];
    return s >= 0 && order ? order[s] ?? -1 : s;
  });
  const results = a.questionIds.map((id, i) => byId.get(id)?.correct === original[i]);
  const correctCount = results.filter(Boolean).length;
  const total = a.questionIds.length || 1;
  const score = Math.round((correctCount / total) * 1000) / 10;
  const passed = score >= TEST.passPercent;

  const claimed = await prisma.testAttempt.updateMany({
    where: { id: a.id, submittedAt: null },
    data: { submittedAt: now, answers: original, scorePercent: score, passed, blurCount: Math.max(0, Math.min(999, Math.floor(blurCount) || 0)) },
  });
  if (claimed.count === 0) throw new Error("already_submitted");

  const weak = new Map<string, string>();
  a.questionIds.forEach((id, i) => {
    const q = byId.get(id);
    if (q && !results[i]) weak.set(q.lesson.id, q.lesson.title);
  });

  let certificateId: string | null = null;
  let distinction = false;
  let pathCertificates: string[] = [];
  if (passed) {
    const issued = await issueCourseCertificate(user, a.courseNum, score, a.id);
    certificateId = issued.id;
    distinction = issued.distinction;
    pathCertificates = await issuePathCertificates(user);
  }

  return {
    score,
    passed,
    correctCount,
    total: a.questionIds.length,
    certificateId,
    distinction,
    pathCertificates,
    weakLessons: [...weak].map(([id, title]) => ({ id, title })),
    retryAt: passed ? null : new Date(now.getTime() + TEST.cooldownHours * 3_600_000).toISOString(),
  };
}

/** One certificate per course: a second pass returns the existing one. */
async function issueCourseCertificate(user: User, courseNum: number, score: number, attemptId: string) {
  const existing = await prisma.certificate.findFirst({ where: { userId: user.id, type: "COURSE", courseNum, status: "valid" } });
  if (existing) return existing;

  // Distinction: 80%+ and the course's last project (the capstone) submitted.
  const course = await prisma.course.findUnique({ where: { num: courseNum }, include: { modules: { orderBy: { order: "desc" }, include: { lessons: { where: { type: "task" }, orderBy: { order: "desc" }, take: 1 } } } } });
  const capstone = course?.modules.flatMap((m) => m.lessons)[0];
  const capstoneDone = capstone ? !!(await prisma.submission.findFirst({ where: { userId: user.id, lessonId: capstone.id, NOT: { status: "redo" } } })) : false;
  const distinction = score >= TEST.distinctionPercent && capstoneDone;

  return prisma.certificate.create({
    data: {
      id: await uniqueCertificateId(String(courseNum).padStart(2, "0")),
      userId: user.id,
      type: "COURSE",
      courseNum,
      score,
      distinction,
      template: distinction ? "GOLD" : "CLASSIC",
      name: user.name?.trim() || user.email,
      attemptId,
    },
  });
}

/** Bonus Career Course certificate for every path whose courses all have a valid course certificate. */
export async function issuePathCertificates(user: User) {
  const certs = await prisma.certificate.findMany({ where: { userId: user.id, status: "valid" } });
  const byCourse = new Map(certs.filter((c) => c.type === "COURSE" && c.courseNum !== null).map((c) => [c.courseNum!, c]));
  const havePath = new Set(certs.filter((c) => c.type === "CAREER_PATH").map((c) => c.pathSlug));
  const issued: string[] = [];
  for (const p of CAREER_PATHS) {
    if (havePath.has(p.slug) || !p.courseNums.every((n) => byCourse.has(n))) continue;
    const scores = p.courseNums.map((n) => byCourse.get(n)!.score);
    const c = await prisma.certificate.create({
      data: {
        id: await uniqueCertificateId("CP"),
        userId: user.id,
        type: "CAREER_PATH",
        pathSlug: p.slug,
        score: Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10,
        distinction: p.courseNums.every((n) => byCourse.get(n)!.distinction),
        template: "GOLD",
        name: user.name?.trim() || user.email,
      },
    });
    issued.push(c.id);
  }
  return issued;
}

/** Display details for a certificate (public: verify page and certificate page). */
export async function certificateDetails(id: string) {
  const cert = await prisma.certificate.findUnique({ where: { id: id.trim().toUpperCase() } });
  if (!cert) return null;
  if (cert.type === "CAREER_PATH") {
    const path = CAREER_PATHS.find((p) => p.slug === cert.pathSlug);
    return {
      cert,
      title: path ? `${path.name} Career Course` : "Career Course",
      kind: "path" as const,
      skills: path ? path.courseNums.map((n) => byNum(n).title) : [],
    };
  }
  const course = cert.courseNum !== null ? byNum(cert.courseNum) : null;
  const modules = cert.courseNum !== null
    ? await prisma.module.findMany({ where: { course: { num: cert.courseNum } }, orderBy: { order: "asc" }, select: { title: true } })
    : [];
  return { cert, title: course?.title ?? "Course", kind: "course" as const, skills: modules.map((m) => m.title).slice(0, 5) };
}
