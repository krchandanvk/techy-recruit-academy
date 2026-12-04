"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CAREER_PATHS, byNum } from "@/data/courses";
import { PLANS, inr, type Duration } from "@/lib/pricing";

type Opt = { id: string; label: string };

const STAGES: Opt[] = [
  { id: "student", label: "Student hoon" },
  { id: "fresher", label: "Fresher, job dhundh raha hoon" },
  { id: "working", label: "Job karta hoon" },
  { id: "switch", label: "Career badalna hai" },
  { id: "home", label: "Ghar se kaam karna hai" },
];

// Each interest points at one or two career paths (first is the main pick).
const INTERESTS: (Opt & { paths: string[] })[] = [
  { id: "numbers", label: "Numbers aur Excel", paths: ["data-analyst"] },
  { id: "ai", label: "Coding aur AI", paths: ["data-scientist-ai-engineer", "ai-automation-specialist"] },
  { id: "automation", label: "AI tools, no-code", paths: ["ai-automation-specialist"] },
  { id: "cloud", label: "Cloud aur servers", paths: ["cloud-devops-engineer"] },
  { id: "security", label: "Cyber security", paths: ["cybersecurity-analyst"] },
  { id: "web", label: "Website aur apps", paths: ["full-stack-developer"] },
  { id: "design", label: "Design aur video", paths: ["ui-ux-visual-designer", "video-creator-editor"] },
  { id: "marketing", label: "Marketing aur social media", paths: ["digital-marketer", "content-copywriter"] },
  { id: "accounts", label: "Accounts aur finance", paths: ["accounts-tax-executive", "financial-analyst"] },
  { id: "manage", label: "Management, operations", paths: ["project-operations-manager"] },
  { id: "health", label: "Healthcare", paths: ["healthcare-it"] },
  { id: "freelance", label: "Freelancing", paths: ["freelancer-remote-pro"] },
];

const GOALS: Opt[] = [
  { id: "job", label: "Pehli job ya nayi job" },
  { id: "grow", label: "Promotion, better salary" },
  { id: "income", label: "Freelance income" },
  { id: "skill", label: "Bas ek skill seekhni hai" },
];

const TIMES: Opt[] = [
  { id: "15", label: "15 minute" },
  { id: "30", label: "30 minute" },
  { id: "60", label: "1 ghanta ya zyada" },
];

// A short, honest next step based on where the learner is today.
const STAGE_TIP: Record<string, string> = {
  student: "College ke saath roz thoda time do. Course ka project resume aur internship applications mein dikhana.",
  fresher: "Project aur certificate ko resume aur LinkedIn pe sabse upar rakho. Interview guidance course ke saath milti hai.",
  working: "Naukri ke saath chalne ke liye 15-30 minute roz kaafi hai. Seekhi hui cheez apne kaam mein turant use karo.",
  switch: "Pehle path ka pehla course poora karo, phir project ke saath naye role ke liye apply karo.",
  home: "Path ke saath Freelancing on Upwork & Fiverr course bhi dekho, taaki pehla client jaldi mile.",
};

const single = PLANS.find((p) => p.type === "single")!;
const path = PLANS.find((p) => p.type === "path")!;
const all = PLANS.find((p) => p.type === "all")!;

function Chips({ name, options, value, onChange }: { name: string; options: Opt[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={name} className="mt-3 flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
              on ? "border-coral bg-coral text-navy" : "border-navy-3 text-[#E2E4F3] hover:border-coral hover:text-white"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function CourseFinder() {
  const [stage, setStage] = useState("");
  const [interest, setInterest] = useState("");
  const [goal, setGoal] = useState("");
  const [time, setTime] = useState("");
  const answered = [stage, interest, goal, time].filter(Boolean).length;

  const result = useMemo(() => {
    if (!interest || !goal || !time) return null;
    const pick = INTERESTS.find((i) => i.id === interest)!;
    const main = CAREER_PATHS.find((p) => p.slug === pick.paths[0])!;
    const alt = pick.paths[1] ? CAREER_PATHS.find((p) => p.slug === pick.paths[1]) : undefined;
    const courses = main.courseNums.map(byNum);
    const weeks = courses.reduce((n, c) => n + c.weeks, 0);
    // Less daily time or a long path: the 12-month plan gives enough room to finish.
    const duration: Duration = time === "15" || (time === "30" && weeks > 26) ? "12m" : "6m";
    const separately = courses.length * single.price[duration];
    const skillOnly = goal === "skill";
    return { main, alt, courses, weeks, duration, separately, skillOnly };
  }, [interest, goal, time]);

  return (
    <section id="course-finder" aria-labelledby="finder-title" className="mt-16 scroll-mt-6 overflow-hidden rounded-3xl bg-navy text-white">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="p-6 sm:p-10">
          <h2 id="finder-title" className="font-display text-3xl font-bold leading-tight">Kaunsa course aapke liye sahi hai?</h2>
          <p className="mt-2 max-w-xl text-[#C9CCE6]">4 chhote sawaal. Jawab do, hum aapke interest aur goal ke hisaab se course ya bundle suggest karenge.</p>

          <fieldset className="mt-8">
            <legend className="font-display text-lg font-semibold">1. Aap abhi kya karte ho?</legend>
            <Chips name="Aap abhi kya karte ho" options={STAGES} value={stage} onChange={setStage} />
          </fieldset>
          <fieldset className="mt-7">
            <legend className="font-display text-lg font-semibold">2. Aapko kya pasand hai?</legend>
            <Chips name="Aapko kya pasand hai" options={INTERESTS} value={interest} onChange={setInterest} />
          </fieldset>
          <fieldset className="mt-7">
            <legend className="font-display text-lg font-semibold">3. Course se kya chahiye?</legend>
            <Chips name="Course se kya chahiye" options={GOALS} value={goal} onChange={setGoal} />
          </fieldset>
          <fieldset className="mt-7">
            <legend className="font-display text-lg font-semibold">4. Roz kitna time de sakte ho?</legend>
            <Chips name="Roz kitna time" options={TIMES} value={time} onChange={setTime} />
          </fieldset>
        </div>

        <div className="bg-navy-2 p-6 sm:p-10" aria-live="polite">
          {!result ? (
            <div className="flex h-full flex-col justify-center">
              <p className="font-display text-xl font-semibold">Aapka recommendation yahan aayega</p>
              <p className="mt-2 text-sm text-[#C9CCE6]">{answered} / 4 sawaal ho gaye. Sawaal 2, 3 aur 4 ke jawab zaroori hain.</p>
              <div className="mt-6 h-2 w-full rounded-full bg-navy-3" aria-hidden="true">
                <div className="h-2 rounded-full bg-coral transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(answered / 4) * 100}%` }} />
              </div>
            </div>
          ) : (
            <div>
              <p className="text-sm text-[#C9CCE6]">Aapke liye sabse sahi</p>
              {result.skillOnly ? (
                <>
                  <h3 className="mt-1 font-display text-2xl font-bold">{result.courses[0].title}</h3>
                  <p className="mt-1 text-sm text-[#C9CCE6]">{result.courses[0].level} · {result.courses[0].weeks} hafte · {result.courses[0].outcome}</p>
                  <div className="mt-5 rounded-2xl bg-white p-5 text-navy">
                    <p className="text-sm text-ink-2">Single course, {result.duration === "6m" ? "7 mahine" : "15 mahine"} access</p>
                    <p className="mt-1 font-display text-3xl font-bold">
                      {inr(single.price[result.duration])} <span className="text-base font-medium text-ink-2">+ GST</span>
                    </p>
                    <p className="mt-1 text-sm text-ink-3"><s>{inr(result.duration === "6m" ? 1499 : 2499)}</s> MRP · free certificate</p>
                  </div>
                  <p className="mt-4 text-sm text-[#C9CCE6]">
                    Baad mein poora <strong className="text-white">{result.main.name}</strong> path lena ho toh 30 din ke andar upgrade karo, jo pay kiya woh adjust ho jayega.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="mt-1 font-display text-2xl font-bold">{result.main.name} career path</h3>
                  <p className="mt-1 text-sm text-[#C9CCE6]">Roles: {result.main.roles}</p>
                  <ol className="mt-4 space-y-2">
                    {result.courses.map((c, i) => (
                      <li key={c.num} className="flex gap-3 text-sm">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral text-xs font-bold text-navy">{i + 1}</span>
                        <span><Link href={`/courses/${c.slug}`} className="font-semibold text-white underline-offset-2 hover:underline">{c.title}</Link> <span className="text-[#C9CCE6]">· {c.weeks} hafte</span></span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 rounded-2xl bg-white p-5 text-navy">
                    <p className="text-sm text-ink-2">Career Path bundle, {result.duration === "6m" ? "7 mahine" : "15 mahine"} access, {result.courses.length} courses + bonus path certificate</p>
                    <p className="mt-1 font-display text-3xl font-bold">
                      {inr(path.price[result.duration])} <span className="text-base font-medium text-ink-2">+ GST</span>
                    </p>
                    <p className="mt-1 text-sm text-ink-2">
                      Alag-alag lene pe {inr(result.separately)}. Bundle mein{" "}
                      <strong className="text-[#166534]">{inr(result.separately - path.price[result.duration])} bachat</strong>.
                    </p>
                  </div>
                  {result.alt && (
                    <p className="mt-4 text-sm text-[#C9CCE6]">
                      Yeh bhi dekho: <Link href={`/career-paths#${result.alt.slug}`} className="font-semibold text-white underline">{result.alt.name}</Link>
                    </p>
                  )}
                </>
              )}
              {stage && (
                <p className="mt-4 rounded-xl border border-navy-3 p-3 text-sm text-[#E2E4F3]">
                  <strong className="text-white">Aapke liye tip:</strong> {STAGE_TIP[stage]}
                </p>
              )}
              <p className="mt-3 text-xs text-[#C9CCE6]">
                Sab kuch seekhna hai? All-Access mein saare 50 courses {inr(all.price["6m"])} + GST se.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/career-paths#${result.main.slug}`} className="inline-flex min-h-12 items-center rounded-2xl bg-coral-dark px-5 font-bold text-white">
                  Path ki details dekho
                </Link>
                <Link href="/login" className="inline-flex min-h-12 items-center rounded-2xl border border-navy-3 px-5 font-semibold text-white hover:border-coral">
                  Free account banao
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
