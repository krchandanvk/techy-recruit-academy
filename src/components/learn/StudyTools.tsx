"use client";
import { useEffect, useRef, useState } from "react";
import { T } from "@/components/T";
import { saveNote } from "@/app/learn/actions";
import Link from "next/link";

export type ToolCourse = { slug: string; title: string; done: number; total: number };

type Tab = "notes" | "courses" | "calc" | "cal";

// Floating study tools on lesson pages: My Notes (saved per lesson),
// a calculator and a calendar with the current date and time.
export function StudyTools({ lessonId, initialNote, courses = [], currentSlug }: { lessonId?: string; initialNote: string; courses?: ToolCourse[]; currentSlug?: string }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>(lessonId ? "notes" : "calc");

  return (
    <div className="fixed bottom-4 right-4 z-50 print:hidden">
      {open && (
        <div role="dialog" aria-label="Study tools" className="mb-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="flex border-b border-slate-200 text-sm" role="tablist">
            {lessonId && <TabBtn id="notes" tab={tab} setTab={setTab}><T hi="📝 Notes" en="📝 Notes" /></TabBtn>}
            {courses.length > 0 && <TabBtn id="courses" tab={tab} setTab={setTab}><T hi="📚 Courses" en="📚 Courses" /></TabBtn>}
            <TabBtn id="calc" tab={tab} setTab={setTab}><T hi="🧮 Calc" en="🧮 Calc" /></TabBtn>
            <TabBtn id="cal" tab={tab} setTab={setTab}><T hi="📅 Calendar" en="📅 Calendar" /></TabBtn>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="px-3 text-ink-3">✕</button>
          </div>
          <div className="p-3">
            {tab === "notes" && lessonId && <Notes lessonId={lessonId} initial={initialNote} />}
            {tab === "courses" && <CourseList courses={courses} currentSlug={currentSlug} />}
            {tab === "calc" && <Calculator />}
            {tab === "cal" && <Calendar />}
          </div>
        </div>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="ml-auto flex min-h-12 items-center gap-2 rounded-full bg-navy px-5 text-sm font-bold text-white shadow-lg">
        🧰 <T hi="Study tools" en="Study tools" />
      </button>
    </div>
  );
}

function TabBtn({ id, tab, setTab, children }: { id: Tab; tab: Tab; setTab: (t: Tab) => void; children: React.ReactNode }) {
  return (
    <button type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
      className={`flex-1 px-2 py-2.5 font-semibold ${tab === id ? "border-b-2 border-coral-dark text-navy" : "text-ink-3"}`}>
      {children}
    </button>
  );
}

function Notes({ lessonId, initial }: { lessonId: string; initial: string }) {
  const [text, setText] = useState(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef(text);

  const save = async (value: string) => {
    setStatus("saving");
    try { await saveNote(lessonId, value); setStatus("saved"); } catch { setStatus("error"); }
  };
  useEffect(() => () => { if (timer.current) { clearTimeout(timer.current); void saveNote(lessonId, latest.current); } }, [lessonId]);

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          latest.current = e.target.value;
          setStatus("idle");
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => { timer.current = null; void save(latest.current); }, 1200);
        }}
        rows={9}
        placeholder="Apne words mein likho: is lesson ke 3 main points kya the?"
        aria-label="My notes for this lesson"
        className="w-full rounded-xl border border-slate-200 bg-[#FFFBEA] p-3 text-sm leading-relaxed outline-none focus:border-navy"
      />
      <p className="mt-1 text-xs text-ink-3" aria-live="polite">
        {status === "saving" ? "Save ho raha…" : status === "saved" ? "✓ Save ho gaya" : status === "error" ? "Save nahi hua, dobara likho" : "Apne aap save hota hai. Sirf aap dekh sakte ho."}
      </p>
    </div>
  );
}

function Calculator() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "%", "+"];

  const evaluate = () => {
    const js = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/%/g, "/100");
    if (!/^[\d+\-*/.() ]+$/.test(js)) return setResult("Error");
    try {
      // Only digits and + - * / ( ) . reach here, checked by the regex above.
      const v = Function(`"use strict"; return (${js})`)() as number;
      setResult(Number.isFinite(v) ? String(Math.round(v * 1e10) / 1e10) : "Error");
    } catch { setResult("Error"); }
  };

  return (
    <div>
      <div className="rounded-xl bg-page px-3 py-2 text-right font-mono">
        <div className="min-h-5 text-sm text-ink-3">{expr || "0"}</div>
        <div className="text-2xl font-bold">{result ?? " "}</div>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {keys.map((k) => (
          <button key={k} type="button" onClick={() => { setExpr((e) => e + k); setResult(null); }}
            className={`min-h-11 rounded-lg text-lg font-semibold ${/\d|\./.test(k) ? "bg-white border border-slate-200" : "bg-[#EEF0F8]"}`}>{k}</button>
        ))}
        <button type="button" onClick={() => { setExpr(""); setResult(null); }} className="min-h-11 rounded-lg bg-coral-tint font-semibold text-coral-text">C</button>
        <button type="button" onClick={() => setExpr((e) => e.slice(0, -1))} className="min-h-11 rounded-lg bg-[#EEF0F8] font-semibold">⌫</button>
        <button type="button" onClick={() => setExpr((e) => e + "(")} className="min-h-11 rounded-lg bg-[#EEF0F8] font-semibold">(</button>
        <button type="button" onClick={() => setExpr((e) => e + ")")} className="min-h-11 rounded-lg bg-[#EEF0F8] font-semibold">)</button>
        <button type="button" onClick={evaluate} className="col-span-4 min-h-11 rounded-lg bg-navy text-lg font-bold text-white">=</button>
      </div>
    </div>
  );
}

function Calendar() {
  const [now, setNow] = useState(() => new Date());
  const [view, setView] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);

  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // Monday first
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const isToday = (d: number) => d === now.getDate() && view.getMonth() === now.getMonth() && view.getFullYear() === now.getFullYear();

  return (
    <div>
      <p className="text-center font-display text-2xl font-bold tabular-nums">{now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</p>
      <p className="text-center text-sm text-ink-2">{now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" aria-label="Previous month" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))} className="min-h-9 rounded-lg px-3">‹</button>
        <span className="text-sm font-semibold">{view.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</span>
        <button type="button" aria-label="Next month" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))} className="min-h-9 rounded-lg px-3">›</button>
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="py-1 font-semibold text-ink-3">{d}</span>)}
        {cells.map((d, i) => (
          <span key={i} className={`rounded-md py-1.5 ${d && isToday(d) ? "bg-coral-dark font-bold text-white" : ""}`}>{d ?? ""}</span>
        ))}
      </div>
    </div>
  );
}

/** One-tap switch between the learner's courses, with progress. */
function CourseList({ courses, currentSlug }: { courses: ToolCourse[]; currentSlug?: string }) {
  return (
    <ul className="max-h-80 space-y-1.5 overflow-y-auto">
      {courses.map((c) => {
        const pct = c.total ? Math.round((c.done / c.total) * 100) : 0;
        const here = c.slug === currentSlug;
        return (
          <li key={c.slug}>
            <Link href={`/learn/${c.slug}`} aria-current={here ? "page" : undefined}
              className={`block rounded-xl border px-3 py-2 text-sm no-underline ${here ? "border-coral-dark bg-coral-tint" : "border-slate-200 hover:border-navy"}`}>
              <span className="block font-semibold text-navy">{c.title}</span>
              <span className="mt-1 flex items-center gap-2 text-xs text-ink-3">
                <span className="h-1.5 flex-1 rounded-full bg-slate-200" aria-hidden="true">
                  <span className="block h-1.5 rounded-full bg-coral-dark" style={{ width: `${pct}%` }} />
                </span>
                {c.done}/{c.total} · {pct}%
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
