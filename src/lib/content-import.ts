import "server-only";
import fs from "node:fs";
import path from "node:path";
import { prisma } from "@/lib/db";
import { checkVisuals } from "@/lib/visuals";

/**
 * Course content lives in the repo as reviewed drafts:
 *
 *   content/courses/04-chatgpt-and-ai-tools-for-business/
 *     m1-01-ai-tools-basics.md     module 1 (by module order), lesson 1
 *
 * Lesson file:
 *   ---
 *   title: Lesson title
 *   type: text            text | task
 *   minutes: 10
 *   free: false           true = free preview
 *   ---
 *   ===hi===          Hinglish markdown (SAMJHO "## S - ..." headings)
 *   ===en===          English markdown (optional)
 *   ===cheat-hi===    optional
 *   ===cheat-en===    optional
 *   ===questions===   blocks separated by a blank line:
 *       Q: Hinglish question || English question
 *       - wrong option hi || wrong option en
 *       * correct option hi || correct option en
 *       > explanation hi || explanation en
 *
 * Import matches lessons by (module, order): existing rows are updated in
 * place (ids, progress and notes stay), new ones are created, and each
 * lesson's questions are replaced. After import the database is the source
 * of truth; edits made in the admin editor are overwritten by the next import
 * of the same course.
 */
const ROOT = path.join(process.cwd(), "content", "courses");

type Q = { textHi: string; textEn: string | null; optionsHi: string[]; optionsEn: string[]; correct: number; explainHi: string | null; explainEn: string | null };
type ParsedLesson = {
  file: string; module: number; order: number; title: string; type: "text" | "task"; durationSec: number; isFreePreview: boolean;
  bodyHi: string | null; bodyEn: string | null; cheatHi: string | null; cheatEn: string | null; questions: Q[];
};

const split2 = (s: string): [string, string | null] => {
  const i = s.indexOf("||");
  return i < 0 ? [s.trim(), null] : [s.slice(0, i).trim(), s.slice(i + 2).trim() || null];
};
const blank = (s?: string) => (s && s.trim() ? s.trim() : null);

/** Same question text always gives the same option order, so re-imports don't reshuffle. */
function shuffleOptions(q: Q): Q {
  let seed = 0;
  for (const ch of q.textHi) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const idx = q.optionsHi.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return {
    ...q,
    optionsHi: idx.map((i) => q.optionsHi[i]),
    optionsEn: q.optionsEn.length ? idx.map((i) => q.optionsEn[i]) : [],
    correct: idx.indexOf(q.correct),
  };
}

function parseQuestions(raw: string, file: string): Q[] {
  return raw.trim().split(/\n\s*\n/).filter((b) => b.trim()).map((block) => {
    const q: Q = { textHi: "", textEn: null, optionsHi: [], optionsEn: [], correct: -1, explainHi: null, explainEn: null };
    for (const line of block.split("\n").map((l) => l.trim()).filter(Boolean)) {
      if (line.startsWith("Q:")) [q.textHi, q.textEn] = split2(line.slice(2));
      else if (line.startsWith("-") || line.startsWith("*")) {
        const [hi, en] = split2(line.slice(1));
        if (line.startsWith("*")) q.correct = q.optionsHi.length;
        q.optionsHi.push(hi);
        q.optionsEn.push(en ?? "");
      } else if (line.startsWith(">")) [q.explainHi, q.explainEn] = split2(line.slice(1));
    }
    if (!q.textHi || q.optionsHi.length < 2 || q.correct < 0) throw new Error(`${file}: bad question block "${block.slice(0, 60)}…"`);
    if (q.optionsEn.some((o) => !o)) q.optionsEn = [];
    return shuffleOptions(q);
  });
}

function parseLesson(dir: string, file: string): ParsedLesson {
  const text = fs.readFileSync(path.join(dir, file), "utf8").replace(/\r\n/g, "\n");
  const fm = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!fm) throw new Error(`${file}: missing front matter`);
  const meta = Object.fromEntries(fm[1].split("\n").filter((l) => l.includes(":")).map((l) => {
    const i = l.indexOf(":");
    return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
  }));
  const parts: Record<string, string> = {};
  for (const m of fm[2].matchAll(/===([a-z-]+)===\n([\s\S]*?)(?=\n===[a-z-]+===\n|$)/g)) parts[m[1]] = m[2];
  const pos = file.match(/^m(\d+)-(\d+)/)!;
  if (!meta.title) throw new Error(`${file}: title missing`);
  const visualErrors = [...checkVisuals(parts.hi).map((e) => `hi ${e}`), ...checkVisuals(parts.en).map((e) => `en ${e}`)];
  if (visualErrors.length) throw new Error(`${file}: ${visualErrors.join("; ")}`);
  return {
    file,
    module: Number(pos[1]) - 1,
    order: Number(pos[2]) - 1,
    title: meta.title,
    type: meta.type === "task" ? "task" : "text",
    durationSec: Math.round(Number(meta.minutes || 10) * 60),
    isFreePreview: meta.free === "true",
    bodyHi: blank(parts.hi),
    bodyEn: blank(parts.en),
    cheatHi: blank(parts["cheat-hi"]),
    cheatEn: blank(parts["cheat-en"]),
    questions: blank(parts.questions) ? parseQuestions(parts.questions, file) : [],
  };
}

export function courseContentDir(num: number) {
  if (!fs.existsSync(ROOT)) return null;
  const prefix = `${String(num).padStart(2, "0")}-`;
  const name = fs.readdirSync(ROOT).find((d) => d.startsWith(prefix));
  return name ? path.join(ROOT, name) : null;
}

export function readCourseContent(num: number) {
  const dir = courseContentDir(num);
  if (!dir) return null;
  const files = fs.readdirSync(dir).filter((f) => /^m\d+-\d+.*\.md$/.test(f)).sort();
  return files.map((f) => parseLesson(dir, f));
}

/** Import a course from the repo. Throws with a readable message on any problem; nothing is half-written. */
export async function importCourseContent(num: number) {
  const lessons = readCourseContent(num);
  if (!lessons || lessons.length === 0) throw new Error(`content/courses mein course ${num} ki files nahi mili`);
  const course = await prisma.course.findUniqueOrThrow({ where: { num }, include: { modules: { orderBy: { order: "asc" } } } });
  for (const l of lessons) {
    if (!course.modules[l.module]) throw new Error(`${l.file}: course mein module ${l.module + 1} nahi hai (sirf ${course.modules.length} hain)`);
  }

  let created = 0, updated = 0, questions = 0;
  await prisma.$transaction(async (tx) => {
    for (const l of lessons) {
      const moduleId = course.modules[l.module].id;
      const data = {
        title: l.title, type: l.type, durationSec: l.durationSec, isFreePreview: l.isFreePreview,
        bodyHi: l.bodyHi, bodyEn: l.bodyEn, cheatHi: l.cheatHi, cheatEn: l.cheatEn,
      };
      const existing = await tx.lesson.findFirst({ where: { moduleId, order: l.order } });
      const lesson = existing
        ? await tx.lesson.update({ where: { id: existing.id }, data })
        : await tx.lesson.create({ data: { ...data, moduleId, order: l.order } });
      existing ? updated++ : created++;
      await tx.lessonQuestion.deleteMany({ where: { lessonId: lesson.id } });
      if (l.questions.length) {
        await tx.lessonQuestion.createMany({ data: l.questions.map((q, i) => ({ ...q, lessonId: lesson.id, order: i })) });
        questions += l.questions.length;
      }
    }
  }, { timeout: 60_000 });
  return { created, updated, questions, lessons: lessons.length };
}
