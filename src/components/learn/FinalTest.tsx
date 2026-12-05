"use client";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { T } from "@/components/T";
import { submitTest } from "@/app/test/actions";
import type { TestResult } from "@/lib/certificates";

export type TestQuestion = { id: string; textHi: string; textEn: string | null; optionsHi: string[]; optionsEn: string[] };

const pad = (n: number) => String(n).padStart(2, "0");

// Final certificate test. One question at a time with a jump grid, a timer
// that submits on its own at zero, and a count of tab/window switches.
export function FinalTest({ attemptId, slug, questions, endsAt }: { attemptId: string; slug: string; questions: TestQuestion[]; endsAt: string }) {
  const key = `tra-test-${attemptId}`;
  // Answers are kept in this browser too, so a reload mid-test loses nothing.
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const restored = useRef(false);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(() => Math.max(0, Math.round((new Date(endsAt).getTime() - Date.now()) / 1000)));
  const [result, setResult] = useState<TestResult | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [pending, start] = useTransition();
  const blurs = useRef(0);
  const sent = useRef(false);
  const answered = answers.filter((a) => a !== null).length;

  // Runs before the restore effect below, so the first (empty) render is never saved over a stored answer set.
  useEffect(() => {
    if (!restored.current) return;
    try {
      if (result) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, JSON.stringify(answers));
    } catch { /* storage may be unavailable */ }
  }, [answers, result, key]);
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key) ?? "null");
      if (Array.isArray(saved) && saved.length === questions.length) setAnswers(saved);
    } catch { /* storage may be unavailable */ }
    restored.current = true;
  }, [key, questions.length]);

  const send = useCallback(() => {
    if (sent.current) return;
    sent.current = true;
    start(async () => {
      try {
        setResult(await submitTest(attemptId, answers.map((a) => a ?? -1), blurs.current));
      } catch (e) {
        sent.current = false;
        setErr((e as Error).message === "already_submitted" ? "already" : "network");
      }
    });
  }, [attemptId, answers]);


  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!pending) { setSlow(false); return; }
    const t = setTimeout(() => setSlow(true), 20000);
    return () => clearTimeout(t);
  }, [pending]);

  useEffect(() => {
    if (result) return;
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((new Date(endsAt).getTime() - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) send();
    }, 1000);
    return () => clearInterval(t);
  }, [endsAt, result, send]);

  useEffect(() => {
    if (result) return;
    const onBlur = () => { blurs.current += 1; };
    const onVis = () => { if (document.visibilityState === "hidden") blurs.current += 1; };
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("beforeunload", warn);
    return () => {
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("beforeunload", warn);
    };
  }, [result]);

  if (result) {
    return (
      <div className="card p-6" role="status">
        {result.passed ? (
          <>
            <p className="font-display text-2xl font-bold text-[#166534]"><T hi={`Pass! Score ${result.score}%`} en={`Passed! Score ${result.score}%`} /></p>
            <p className="mt-2 text-ink-2">
              <T hi={`${result.total} mein se ${result.correctCount} sahi.`} en={`${result.correctCount} of ${result.total} correct.`} />{" "}
              {result.distinction && <strong><T hi="With Distinction!" en="With Distinction!" /></strong>}
            </p>
            {result.pathCertificates.length > 0 && (
              <p className="mt-2 rounded-xl bg-[#FEF9C3] px-4 py-3 text-sm"><T hi="Bonus: aapne poora Career Course complete kar liya, Career Course certificate bhi mil gaya!" en="Bonus: you completed a whole Career Course, so you also get the Career Course certificate!" /></p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              {result.certificateId && (
                <a href={`/certificate/${result.certificateId}/pdf`} download className="inline-flex min-h-12 items-center rounded-2xl bg-coral-dark px-6 font-bold text-white">
                  <T hi="Certificate download karo (PDF)" en="Download certificate (PDF)" />
                </a>
              )}
              {result.certificateId && (
                <Link href={`/certificate/${result.certificateId}`} className="inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white">
                  <T hi="Certificate dekho aur design chuno" en="View certificate and pick a design" />
                </Link>
              )}
              <Link href="/dashboard/certificates" className="inline-flex min-h-12 items-center rounded-2xl border border-slate-200 bg-white px-6 font-semibold">
                <T hi="Mere certificates" en="My certificates" />
              </Link>
            </div>
          </>
        ) : (
          <>
            <p className="font-display text-2xl font-bold"><T hi={`Score ${result.score}%: is baar pass nahi hua`} en={`Score ${result.score}%: not a pass this time`} /></p>
            <p className="mt-2 text-ink-2">
              <T
                hi={`${result.total} mein se ${result.correctCount} sahi. Pass ke liye 60% chahiye. Agla attempt 24 ghante baad khulega.`}
                en={`${result.correctCount} of ${result.total} correct. You need 60% to pass. Your next attempt opens in 24 hours.`}
              />
            </p>
            {result.weakLessons.length > 0 && (
              <>
                <p className="mt-4 text-sm font-semibold"><T hi="In lessons ko revise karo:" en="Revise these lessons:" /></p>
                <ul className="mt-2 space-y-1 text-sm">
                  {result.weakLessons.map((l) => (
                    <li key={l.id}><Link href={`/learn/${slug}/${l.id}`} className="font-semibold text-coral-text underline-offset-2 hover:underline">{l.title}</Link></li>
                  ))}
                </ul>
              </>
            )}
            <Link href={`/learn/${slug}`} className="mt-5 inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white">
              <T hi="Course pe wapas" en="Back to course" />
            </Link>
          </>
        )}
      </div>
    );
  }

  const q = questions[i];
  const opts = q.optionsHi;
  const low = left <= 60;

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-1 mb-4 flex items-center justify-between gap-3 rounded-2xl bg-navy px-4 py-3 text-white">
        <span className="text-sm"><T hi={`Sawaal ${i + 1}/${questions.length} · ${answered} jawab diye`} en={`Question ${i + 1}/${questions.length} · ${answered} answered`} /></span>
        <span className={`font-display text-lg font-bold tabular-nums ${low ? "text-[#FCA5A5]" : ""}`} aria-live={low ? "assertive" : "off"} suppressHydrationWarning>
          ⏱ {pad(Math.floor(left / 60))}:{pad(left % 60)}
        </span>
      </div>

      <fieldset className="card p-6">
        <legend className="sr-only">Question {i + 1}</legend>
        <p className="font-display text-lg font-semibold"><T hi={q.textHi} en={q.textEn ?? q.textHi} /></p>
        <div className="mt-4 space-y-2">
          {opts.map((o, j) => {
            const on = answers[i] === j;
            return (
              <label key={j} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm ${on ? "border-navy bg-page" : "border-slate-200 hover:border-navy"}`}>
                <input type="radio" name={`q${i}`} checked={on} onChange={() => setAnswers((a) => a.map((x, k) => (k === i ? j : x)))} className="mt-0.5 h-4 w-4 accent-navy" />
                <span><T hi={o} en={q.optionsEn[j] || o} /></span>
              </label>
            );
          })}
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-2">
          <button type="button" onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0} className="min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold disabled:opacity-40">
            ← <T hi="Pichhla" en="Previous" />
          </button>
          {i < questions.length - 1 ? (
            <button type="button" onClick={() => setI((x) => Math.min(questions.length - 1, x + 1))} className="min-h-11 rounded-xl bg-navy px-5 text-sm font-bold text-white">
              <T hi="Agla" en="Next" /> →
            </button>
          ) : (
            <button type="button" onClick={() => setConfirm(true)} className="min-h-11 rounded-xl bg-coral-dark px-5 text-sm font-bold text-white">
              <T hi="Test submit karo" en="Submit test" />
            </button>
          )}
        </div>
      </fieldset>

      <nav aria-label="Questions" className="mt-4 flex flex-wrap gap-1.5">
        {questions.map((_, k) => (
          <button key={k} type="button" onClick={() => setI(k)} aria-current={k === i ? "step" : undefined}
            className={`h-9 w-9 rounded-lg text-xs font-bold ${k === i ? "bg-navy text-white" : answers[k] !== null ? "bg-[#DCFCE7] text-[#166534]" : "bg-white text-ink-2 ring-1 ring-slate-200"}`}>
            {k + 1}
          </button>
        ))}
      </nav>

      {!confirm && answered === questions.length && i !== questions.length - 1 && (
        <button type="button" onClick={() => setConfirm(true)} className="mt-4 min-h-11 rounded-xl bg-coral-dark px-5 text-sm font-bold text-white">
          <T hi="Saare jawab ho gaye: submit karo" en="All answered: submit" />
        </button>
      )}

      {confirm && (
        <div className="card mt-4 p-5" role="alertdialog" aria-label="Submit test">
          <p className="font-semibold">
            <T
              hi={answered < questions.length ? `${questions.length - answered} sawaal baaki hain. Phir bhi submit karein?` : "Pakka submit karein? Submit ke baad jawab nahi badal sakte."}
              en={answered < questions.length ? `${questions.length - answered} questions are unanswered. Submit anyway?` : "Submit now? You can't change answers after submitting."}
            />
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={send} disabled={pending} className="min-h-11 rounded-xl bg-coral-dark px-5 text-sm font-bold text-white disabled:opacity-60">
              {pending ? <T hi="Check ho raha hai..." en="Marking..." /> : <T hi="Haan, submit" en="Yes, submit" />}
            </button>
            <button type="button" onClick={() => setConfirm(false)} className="min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold">
              <T hi="Wapas jao" en="Go back" />
            </button>
          </div>
        </div>
      )}
      {pending && !confirm && <p className="mt-4 text-sm text-ink-2"><T hi="Time khatam, test submit ho raha hai..." en="Time's up, submitting your test..." /></p>}
      {slow && !result && !err && (
        <p role="status" className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]">
          <T hi="Thoda zyada time lag raha hai. Aapke jawab save ho chuke hain." en="This is taking longer than usual. Your answers are saved." />{" "}
          <Link href={`/test/${slug}`} className="font-bold underline"><T hi="Result yahan dekho" en="See your result here" /></Link>
        </p>
      )}
      {err && (
        <p role="alert" className="mt-4 rounded-xl bg-[#FEE2E2] px-4 py-3 text-sm text-[#991B1B]">
          {err === "already" ? <><T hi="Yeh test pehle hi submit ho chuka hai." en="This test was already submitted." />{" "}<Link href={`/test/${slug}`} className="font-bold underline"><T hi="Result dekho" en="See result" /></Link></> : <T hi="Network dikkat. Dobara submit karo." en="Network problem. Please submit again." />}
        </p>
      )}
    </div>
  );
}
