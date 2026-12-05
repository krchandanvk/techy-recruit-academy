import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { renderLesson, readingMinutes, STEPS } from "@/lib/markdown";
import { ADMIN_NAV } from "../../../../nav";
import { saveContent, saveQuestion, deleteQuestion } from "./actions";
import { TemplateButton } from "./TemplateButton";
import { checkVisuals } from "@/lib/visuals";
import { VisualFx } from "@/components/learn/VisualFx";

export const metadata: Metadata = { title: "Lesson editor | Admin", robots: { index: false } };

const area = "w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-[13px] leading-relaxed outline-none focus:border-navy";
const field = "min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-navy";

const ERR: Record<string, string> = {
  question: "Sawaal (Hinglish) aur kam se kam 2 options chahiye, aur sahi option ke aage * lagao.",
  options_en: "English options utne hi hon jitne Hinglish, aur * usi number wale option pe ho.",
};

type Q = { id: string; textHi: string; textEn: string | null; optionsHi: string[]; optionsEn: string[]; correct: number; explainHi: string | null; explainEn: string | null };
const optionText = (opts: string[], correct: number) => opts.map((o, i) => (i === correct ? `* ${o}` : o)).join("\n");

function QuestionForm({ lessonId, q }: { lessonId: string; q?: Q }) {
  return (
    <form action={saveQuestion} className="grid gap-3 md:grid-cols-2">
      <input type="hidden" name="lessonId" value={lessonId} />
      {q && <input type="hidden" name="questionId" value={q.id} />}
      <label className="text-xs font-semibold">Sawaal (Hinglish)<textarea name="textHi" required rows={2} defaultValue={q?.textHi} className={area} /></label>
      <label className="text-xs font-semibold">Question (English)<textarea name="textEn" rows={2} defaultValue={q?.textEn ?? ""} className={area} /></label>
      <label className="text-xs font-semibold">Options, ek line mein ek; sahi wale ke aage *
        <textarea name="optionsHi" required rows={4} defaultValue={q ? optionText(q.optionsHi, q.correct) : ""} placeholder={"VLOOKUP\n* XLOOKUP\nSUMIF"} className={area} />
      </label>
      <label className="text-xs font-semibold">Options (English), same order
        <textarea name="optionsEn" rows={4} defaultValue={q ? optionText(q.optionsEn, q.correct) : ""} className={area} />
      </label>
      <label className="text-xs font-semibold">Sahi kyun hai (1 line)<input name="explainHi" defaultValue={q?.explainHi ?? ""} className={field} /></label>
      <label className="text-xs font-semibold">Why it's right (1 line)<input name="explainEn" defaultValue={q?.explainEn ?? ""} className={field} /></label>
      <div className="md:col-span-2">
        <SubmitButton className="min-h-9 rounded-lg bg-navy px-4 text-xs font-bold text-white">{q ? "Sawaal save karo" : "+ Sawaal jodo"}</SubmitButton>
      </div>
    </form>
  );
}

export default async function LessonEditor({
  params, searchParams,
}: {
  params: Promise<{ num: string; id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { num, id } = await params;
  const { saved, error } = await searchParams;
  const user = await requireRole(STAFF_ROLES, `/admin/courses/${num}/lessons/${id}`);
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: { module: { include: { course: true } }, questions: { orderBy: { order: "asc" } } },
  });
  if (!lesson || String(lesson.module.course.num) !== num) notFound();
  const preview = renderLesson(lesson.bodyHi);
  const previewEn = renderLesson(lesson.bodyEn);
  const visualErrors = [
    ...checkVisuals(lesson.bodyHi).map((e) => `Hinglish: ${e}`),
    ...checkVisuals(lesson.bodyEn).map((e) => `English: ${e}`),
  ];
  const missingSteps = (Object.keys(STEPS) as (keyof typeof STEPS)[]).filter((k) => !preview.sections.some((s) => s.step === k));

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/courses" title="Lesson editor" extraLink={{ href: "/dashboard", label: "Student view" }}>
      <Link href={`/admin/courses/${num}`} className="text-sm font-semibold text-coral-text">← {lesson.module.course.title}</Link>
      <h2 className="mt-2 font-display text-2xl font-bold">{lesson.title}</h2>
      <p className="text-sm text-ink-3">
        {lesson.module.title} · {lesson.type === "task" ? "Task / project" : "Reading"} · ~{readingMinutes(lesson.bodyHi)} min padhne mein
        {lesson.isFreePreview && " · Free preview"}
      </p>

      <VisualFx />
      {visualErrors.length > 0 && (
        <div role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">
          <strong>Visuals mein galti ({visualErrors.length}) — publish se pehle theek karo:</strong>
          <ul className="mt-1 list-disc pl-5">{visualErrors.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      )}
      {saved && <p role="status" className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Save ho gaya.</p>}
      {error && ERR[error] && <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">{ERR[error]}</p>}

      <details className="card mt-4 p-4 text-sm">
        <summary className="cursor-pointer font-semibold">Likhne ka tareeka (markdown + SAMJHO)</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
          <li>Har step ek <code>##</code> heading se shuru karo, aage SAMJHO ka letter: <code>## S – Story: …</code>, <code>## A – …</code>, <code>## M – Chunk 1: …</code>, <code>## J – …</code>, <code>## H – …</code>, <code>## O – …</code>. Student ko inse side mein steps ki list dikhegi.</li>
          <li><code>**bold**</code>, <code>- list</code>, <code>1. steps</code>, tables (<code>| a | b |</code>), <code>`code`</code> chalte hain. HTML nahi chalta.</li>
          <li>Picture: <code>![naam](https://…)</code> (sirf https link).</li>
          <li>Visuals: <code>```mindmap</code>, <code>```flowchart</code>, <code>```comic</code> ya <code>```callout</code> block ke andar JSON likho; site khud drawing banati hai. Characters: guru, chintu, priya; moods: happy, thinking, surprised, explaining. Hinglish aur English body mein apni-apni bhasha mein likho.</li>
          <li>Task lesson mein project ka kaam likho; student link ya jawab submit karega.</li>
          <li>Har lesson mein 3-5 sawaal neeche jodo (J step). Yahi module quiz aur revision cards mein bhi aate hain.</li>
        </ul>
      </details>

      <form action={saveContent} className="mt-4 space-y-4">
        <input type="hidden" name="lessonId" value={lesson.id} />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card p-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="bodyHi" className="text-sm font-bold">Lesson (Hinglish)</label>
              <TemplateButton target="bodyHi" lang="hi" />
            </div>
            <textarea id="bodyHi" name="bodyHi" rows={24} defaultValue={lesson.bodyHi ?? ""} className={`${area} mt-2`} />
          </div>
          <div className="card p-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="bodyEn" className="text-sm font-bold">Lesson (English)</label>
              <TemplateButton target="bodyEn" lang="en" />
            </div>
            <textarea id="bodyEn" name="bodyEn" rows={24} defaultValue={lesson.bodyEn ?? ""} className={`${area} mt-2`} />
          </div>
          <div className="card p-4">
            <label htmlFor="cheatHi" className="text-sm font-bold">Cheat sheet (Hinglish)</label>
            <p className="text-xs text-ink-3">1 page ka summary. Student app mein dekh sakta hai, download nahi.</p>
            <textarea id="cheatHi" name="cheatHi" rows={8} defaultValue={lesson.cheatHi ?? ""} className={`${area} mt-2`} />
          </div>
          <div className="card p-4">
            <label htmlFor="cheatEn" className="text-sm font-bold">Cheat sheet (English)</label>
            <textarea id="cheatEn" name="cheatEn" rows={8} defaultValue={lesson.cheatEn ?? ""} className={`${area} mt-2 `} />
          </div>
        </div>
        <SubmitButton className="min-h-11 rounded-xl bg-coral-dark px-6 text-sm font-bold text-white">Content save karo</SubmitButton>
      </form>

      <section className="card mt-6 p-5">
        <h3 className="font-display text-lg font-bold">Preview (Hinglish, jaisa student dekhega)</h3>
        {lesson.bodyHi && missingSteps.length > 0 && (
          <p className="mt-2 text-xs text-[#92400E]">Ye SAMJHO steps abhi nahi hain: {missingSteps.join(", ")}. Zaroori nahi, par har lesson mein saare 6 ho toh best.</p>
        )}
        {preview.html ? (
          <div className="lesson-body mt-4" dangerouslySetInnerHTML={{ __html: preview.html }} />
        ) : (
          <p className="mt-2 text-sm text-ink-3">Content save karne ke baad yahan preview dikhega.</p>
        )}
      </section>
      {previewEn.html && (
        <details className="card mt-4 p-5">
          <summary className="cursor-pointer font-display text-lg font-bold">Preview (English)</summary>
          <div className="lesson-body mt-4" dangerouslySetInnerHTML={{ __html: previewEn.html }} />
        </details>
      )}

      <section id="questions" className="card mt-6 p-5">
        <h3 className="font-display text-lg font-bold">Check sawaal ({lesson.questions.length})</h3>
        <p className="text-sm text-ink-3">Lesson ke end mein student inhe karega, turant sahi jawab aur explanation ke saath. 3-5 sawaal rakho.</p>
        <ol className="mt-4 space-y-3">
          {lesson.questions.map((q, i) => (
            <li key={q.id} className="rounded-xl border border-slate-100 bg-page">
              <details>
                <summary className="cursor-pointer px-4 py-3 text-sm">
                  <span className="font-semibold">{i + 1}. {q.textHi}</span>
                  <span className="ml-2 text-xs text-[#166534]">✓ {q.optionsHi[q.correct]}</span>
                  {!q.textEn && <span className="ml-2 text-xs text-ink-3">English baaki</span>}
                </summary>
                <div className="border-t border-slate-200 p-4">
                  <QuestionForm lessonId={lesson.id} q={q} />
                  <form action={deleteQuestion} className="mt-3">
                    <input type="hidden" name="lessonId" value={lesson.id} />
                    <input type="hidden" name="questionId" value={q.id} />
                    <SubmitButton className="min-h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-coral-text">Sawaal hatao</SubmitButton>
                  </form>
                </div>
              </details>
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-4">
          <p className="mb-3 text-sm font-semibold">Naya sawaal</p>
          <QuestionForm lessonId={lesson.id} />
        </div>
      </section>
    </AppShell>
  );
}
