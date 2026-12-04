"use client";
import { useState, useTransition } from "react";
import { T } from "@/components/T";
import { recordCheck, submitModuleQuiz } from "@/app/learn/actions";

export type CheckQuestion = {
  id: string;
  textHi: string;
  textEn: string | null;
  optionsHi: string[];
  optionsEn: string[];
  explainHi: string | null;
  explainEn: string | null;
};

// J step: answer every question, then the server marks them. Correct answers
// are only sent back after submitting, so the quiz can't be read from the page.
export function QuickCheck({
  lessonId, moduleId, questions, lastScore, onDone, title,
}: {
  lessonId?: string; moduleId?: string; questions: CheckQuestion[]; lastScore: number | null; onDone?: () => void; title?: { hi: string; en: string };
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [result, setResult] = useState<{ score: number; correct: number[] } | null>(null);
  const [err, setErr] = useState(false);
  const [pending, start] = useTransition();
  const allAnswered = answers.every((a) => a !== null);

  const submit = () =>
    start(async () => {
      setErr(false);
      try {
        const picked = answers.map((a) => a ?? -1);
        const r = moduleId
          ? await submitModuleQuiz(moduleId, questions.map((q) => q.id), picked)
          : await recordCheck(lessonId!, picked);
        setResult(r);
        onDone?.();
      } catch {
        setErr(true);
      }
    });

  return (
    <section id="check" className={`card p-5 sm:p-6 ${moduleId ? "" : "mt-10"}`} aria-labelledby="check-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="check-title" className="font-display text-xl font-bold"><T {...(title ?? { hi: "Khud check karo", en: "Check yourself" })} /></h2>
        <p className="text-sm text-ink-3">
          <T hi="Ye test nahi hai, yaad pakka karne ka tareeka hai. Bina notes dekhe karo." en="This isn't a test; it's how you lock it in. Try it without your notes." />
        </p>
      </div>
      {lastScore !== null && !result && (
        <p className="mt-2 text-sm text-ink-2"><T hi={`Pichhli baar: ${lastScore}%. Dobara kar sakte ho.`} en={`Last time: ${lastScore}%. You can try again.`} /></p>
      )}

      <ol className="mt-5 space-y-6">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          const right = result ? result.correct[qi] : null;
          return (
            <li key={q.id}>
              <p className="font-semibold">
                {qi + 1}. <T hi={q.textHi} en={q.textEn ?? q.textHi} />
              </p>
              <div role="radiogroup" className="mt-2 grid gap-2">
                {q.optionsHi.map((opt, oi) => {
                  const isChosen = chosen === oi;
                  const state = result ? (oi === right ? "right" : isChosen ? "wrong" : "idle") : isChosen ? "chosen" : "idle";
                  const cls = {
                    idle: "border-slate-200 bg-white",
                    chosen: "border-navy bg-[#EEF0F8]",
                    right: "border-[#16A34A] bg-[#F0FDF4]",
                    wrong: "border-coral-dark bg-coral-tint",
                  }[state];
                  return (
                    <button
                      key={oi}
                      type="button"
                      role="radio"
                      aria-checked={isChosen}
                      disabled={!!result}
                      onClick={() => setAnswers((a) => a.map((x, i) => (i === qi ? oi : x)))}
                      className={`flex min-h-11 items-center gap-3 rounded-xl border-2 px-4 py-2 text-left text-[15px] transition-colors ${cls}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                        {state === "right" ? "✓" : state === "wrong" ? "✗" : String.fromCharCode(65 + oi)}
                      </span>
                      <T hi={opt} en={q.optionsEn[oi] ?? opt} />
                    </button>
                  );
                })}
              </div>
              {result && (q.explainHi || q.explainEn) && (
                <p className={`mt-2 rounded-lg px-3 py-2 text-sm ${chosen === right ? "bg-[#F0FDF4] text-[#166534]" : "bg-[#FEF3C7] text-[#92400E]"}`}>
                  <T hi={q.explainHi ?? q.explainEn ?? ""} en={q.explainEn ?? q.explainHi ?? ""} />
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {err && <p role="alert" className="mt-4 text-sm text-coral-text"><T hi="Save nahi hua. Internet check karke dobara try karo." en="Could not save. Check your connection and try again." /></p>}

      {result ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <p className="font-display text-2xl font-bold">{result.score}%</p>
          <p className="text-sm text-ink-2">
            <T
              hi={moduleId
                ? (result.score >= 60 ? "Badhiya! Ye score save ho gaya." : "Score save ho gaya. Galat wale topics dobara padho aur page refresh karke naye mix ke saath try karo.")
                : (result.score >= 60 ? "Badhiya! Ye sawaal aapke revision cards mein aa gaye, kal dobara aayenge." : "Koi baat nahi. Galat wale sawaal ka lesson part dobara padho; ye revision cards mein bhi aayenge.")}
              en={moduleId
                ? (result.score >= 60 ? "Nice! Your score is saved." : "Score saved. Re-read the weak topics, then refresh for a new mix and try again.")
                : (result.score >= 60 ? "Nice! These questions are now in your revision cards and come back tomorrow." : "No problem. Re-read the part behind the wrong ones; they're in your revision cards too.")}
            />
          </p>
          <button type="button" onClick={() => { setResult(null); setAnswers(questions.map(() => null)); }} className="min-h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold">
            <T hi="Dobara karo" en="Try again" />
          </button>
        </div>
      ) : (
        <button type="button" onClick={submit} disabled={!allAnswered || pending}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-navy px-5 text-sm font-bold text-white disabled:opacity-50">
          {pending && <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />}
          {allAnswered ? <T hi="Jawab check karo" en="Check answers" /> : <T hi="Saare sawaal karo" en="Answer all questions" />}
        </button>
      )}
    </section>
  );
}
