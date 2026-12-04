"use client";
import { useState, useTransition } from "react";
import { T } from "@/components/T";
import { reviewCard } from "@/app/learn/actions";
import type { CheckQuestion } from "./QuickCheck";

type Card = CheckQuestion & { courseTitle: string };

// One card at a time: answer, see if it was right, move on. Right answers wait
// longer before coming back (1, 3, 7, 21, 60 days); wrong ones return tomorrow.
export function RevisionDeck({ cards }: { cards: Card[] }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [res, setRes] = useState<{ right: boolean; correct: number; nextInDays: number } | null>(null);
  const [score, setScore] = useState(0);
  const [pending, start] = useTransition();
  const [err, setErr] = useState(false);

  if (i >= cards.length) {
    return (
      <div className="card p-8 text-center">
        <p className="text-4xl">🎉</p>
        <p className="mt-2 font-display text-2xl font-bold"><T hi="Aaj ka revision poora!" en="Today's revision done!" /></p>
        <p className="mt-1 text-ink-2"><T hi={`${cards.length} mein se ${score} sahi. Kal naye cards aayenge.`} en={`${score} of ${cards.length} right. New cards arrive tomorrow.`} /></p>
      </div>
    );
  }
  const c = cards[i];

  const answer = (oi: number) =>
    start(async () => {
      setPicked(oi);
      setErr(false);
      try {
        const r = await reviewCard(c.id, oi);
        setRes(r);
        if (r.right) setScore((s) => s + 1);
      } catch {
        setErr(true);
        setPicked(null);
      }
    });

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between text-xs text-ink-3">
        <span>{c.courseTitle}</span>
        <span>{i + 1} / {cards.length}</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-page"><div className="h-full bg-coral-dark" style={{ width: `${(i / cards.length) * 100}%` }} /></div>
      <p className="mt-5 font-display text-xl font-bold"><T hi={c.textHi} en={c.textEn ?? c.textHi} /></p>
      <div className="mt-4 grid gap-2">
        {c.optionsHi.map((opt, oi) => {
          const state = res ? (oi === res.correct ? "right" : oi === picked ? "wrong" : "idle") : oi === picked ? "chosen" : "idle";
          const cls = { idle: "border-slate-200 bg-white", chosen: "border-navy bg-[#EEF0F8]", right: "border-[#16A34A] bg-[#F0FDF4]", wrong: "border-coral-dark bg-coral-tint" }[state];
          return (
            <button key={oi} type="button" disabled={!!res || pending} onClick={() => answer(oi)}
              className={`flex min-h-12 items-center gap-3 rounded-xl border-2 px-4 text-left ${cls}`}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                {state === "right" ? "✓" : state === "wrong" ? "✗" : String.fromCharCode(65 + oi)}
              </span>
              <T hi={opt} en={c.optionsEn[oi] ?? opt} />
            </button>
          );
        })}
      </div>
      {err && <p role="alert" className="mt-3 text-sm text-coral-text"><T hi="Save nahi hua, dobara try karo." en="Could not save, try again." /></p>}
      {res && (
        <div className="mt-4">
          <p className={`rounded-lg px-3 py-2 text-sm ${res.right ? "bg-[#F0FDF4] text-[#166534]" : "bg-[#FEF3C7] text-[#92400E]"}`}>
            {res.right ? <T hi={`Sahi! Ye card ${res.nextInDays} din baad aayega.`} en={`Right! This card comes back in ${res.nextInDays} days.`} /> : <T hi="Galat. Ye card kal dobara aayega." en="Not quite. This card comes back tomorrow." />}
            {(c.explainHi || c.explainEn) && <> <T hi={c.explainHi ?? c.explainEn ?? ""} en={c.explainEn ?? c.explainHi ?? ""} /></>}
          </p>
          <button type="button" onClick={() => { setI(i + 1); setPicked(null); setRes(null); }} className="mt-4 min-h-11 rounded-xl bg-navy px-5 text-sm font-bold text-white">
            <T hi="Agla card" en="Next card" />
          </button>
        </div>
      )}
    </div>
  );
}
