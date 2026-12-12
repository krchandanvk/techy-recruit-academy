"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CAREER_PATHS, COURSES, byNum } from "@/data/courses";
import { tier } from "@/lib/pricing";
import { Money } from "@/components/Money";
import { T } from "@/components/T";

type Opt = { id: string; label: string; en: string };

const STAGES: Opt[] = [
  { id: "student", label: "Student hoon", en: "I am a student" },
  { id: "fresher", label: "Fresher, job dhundh raha hoon", en: "Fresher, looking for a job" },
  { id: "working", label: "Job karta hoon", en: "Working professional" },
  { id: "switch", label: "Career badalna hai", en: "Want to switch careers" },
  { id: "home", label: "Ghar se kaam karna hai", en: "Want to work from home" },
];

// Each interest points at one or two Career Courses (first is the main pick).
const INTERESTS: (Opt & { paths: string[] })[] = [
  { id: "numbers", label: "Numbers aur Excel", en: "Numbers and Excel", paths: ["data-analyst"] },
  { id: "ai", label: "Coding aur AI", en: "Coding and AI", paths: ["data-scientist-ai-engineer", "ai-automation-specialist"] },
  { id: "automation", label: "AI tools, no-code", en: "AI tools, no-code", paths: ["ai-automation-specialist"] },
  { id: "cloud", label: "Cloud aur servers", en: "Cloud and servers", paths: ["cloud-devops-engineer"] },
  { id: "security", label: "Cyber security", en: "Cyber security", paths: ["cybersecurity-analyst"] },
  { id: "web", label: "Website aur apps", en: "Websites and apps", paths: ["full-stack-developer"] },
  { id: "design", label: "Design aur video", en: "Design and video", paths: ["ui-ux-visual-designer", "video-creator-editor"] },
  { id: "marketing", label: "Marketing aur social media", en: "Marketing and social media", paths: ["digital-marketer", "content-copywriter"] },
  { id: "accounts", label: "Accounts aur finance", en: "Accounts and finance", paths: ["accounts-tax-executive", "financial-analyst"] },
  { id: "testing", label: "Software testing", en: "Software testing", paths: ["software-tester"] },
  { id: "hr", label: "HR aur recruitment", en: "HR and recruitment", paths: ["hr-recruiter"] },
  { id: "banking", label: "Banking aur insurance", en: "Banking and insurance", paths: ["bfsi-operations", "accounts-tax-executive"] },
  { id: "sales", label: "Sales aur customer support", en: "Sales and customer support", paths: ["sales-customer-success"] },
  { id: "manage", label: "Management, operations", en: "Management, operations", paths: ["project-operations-manager"] },
  { id: "health", label: "Healthcare", en: "Healthcare", paths: ["healthcare-it"] },
  { id: "freelance", label: "Freelancing", en: "Freelancing", paths: ["freelancer-remote-pro"] },
];

const GOALS: Opt[] = [
  { id: "job", label: "Pehli job ya nayi job", en: "First job or a new job" },
  { id: "grow", label: "Promotion, better salary", en: "Promotion, better salary" },
  { id: "income", label: "Freelance income", en: "Freelance income" },
  { id: "skill", label: "Bas ek skill seekhni hai", en: "Just learn one skill" },
];

const TIMES: Opt[] = [
  { id: "15", label: "15 minute", en: "15 minutes" },
  { id: "30", label: "30 minute", en: "30 minutes" },
  { id: "60", label: "1 ghanta ya zyada", en: "1 hour or more" },
];

// A short, honest next step based on where the learner is today.
const STAGE_TIP: Record<string, { hi: string; en: string }> = {
  student: { hi: "College ke saath roz thoda time do. Course ka project resume aur internship applications mein dikhana.", en: "Give it a little time daily alongside college. Show the course project on your resume and internship applications." },
  fresher: { hi: "Project aur certificate ko resume aur LinkedIn pe sabse upar rakho. Interview guidance course ke saath milti hai.", en: "Put your project and certificate at the top of your resume and LinkedIn. Interview guidance comes with the course." },
  working: { hi: "Naukri ke saath chalne ke liye 15-30 minute roz kaafi hai. Seekhi hui cheez apne kaam mein turant use karo.", en: "15 to 30 minutes a day fits around a job. Use what you learn at work straight away." },
  switch: { hi: "Pehle Career Course ka pehla course poora karo, phir project ke saath naye role ke liye apply karo.", en: "Finish the first course of the Career Course, then apply for the new role with your project." },
  home: { hi: "Career Course ke saath Freelancing on Upwork & Fiverr course bhi dekho, taaki pehla client jaldi mile.", en: "Also look at the Freelancing on Upwork & Fiverr course to land your first client sooner." },
};

const path = tier("career_path");
const pick10 = tier("pick_10");
const all = tier("all_access");
const SINGLE_INR = 699, SINGLE_USD = 8.99, PATH_INR = 2396, PATH_USD = 29.99;
const fmtInr = (n: number) => "₹" + n.toLocaleString("en-IN");
const fmtUsd = (n: number) => "$" + n.toFixed(2);

// Course lengths in weeks assume 15 minutes a day; more time a day finishes sooner.
const PACE: Record<string, number> = { "15": 1, "30": 2, "60": 4 };
const TIME_LABEL: Record<string, { hi: string; en: string }> = {
  "15": { hi: "15 minute", en: "15 minutes" },
  "30": { hi: "30 minute", en: "30 minutes" },
  "60": { hi: "1 ghanta", en: "1 hour" },
};

function Chips({ name, options, value, onChange }: { name: string; options: Opt[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={name} className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
      {options.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={`min-h-9 rounded-full border px-3 text-[13px] font-semibold sm:min-h-10 sm:px-4 sm:text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
              on ? "border-coral bg-coral text-navy" : "border-navy-3 text-[#E2E4F3] hover:border-coral hover:text-white"
            }`}
          >
            <T hi={o.label} en={o.en} />
          </button>
        );
      })}
    </div>
  );
}

// Several interests can be picked; the first one picked decides the main path.
function MultiChips({ name, options, value, max, onChange }: { name: string; options: Opt[]; value: string[]; max: number; onChange: (v: string[]) => void }) {
  const full = value.length >= max;
  return (
    <div role="group" aria-label={name} className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
      {options.map((o) => {
        const on = value.includes(o.id);
        const blocked = !on && full;
        return (
          <button
            key={o.id}
            type="button"
            role="checkbox"
            aria-checked={on}
            aria-disabled={blocked}
            onClick={() => {
              if (on) onChange(value.filter((v) => v !== o.id));
              else if (!full) onChange([...value, o.id]);
            }}
            className={`min-h-9 rounded-full border px-3 text-[13px] font-semibold sm:min-h-10 sm:px-4 sm:text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
              on
                ? "border-coral bg-coral text-navy"
                : blocked
                  ? "cursor-not-allowed border-navy-3 text-[#8A8FB5]"
                  : "border-navy-3 text-[#E2E4F3] hover:border-coral hover:text-white"
            }`}
          >
            {on && <span aria-hidden="true">✓ </span>}
            <T hi={o.label} en={o.en} />
          </button>
        );
      })}
    </div>
  );
}

const MAX_INTERESTS = 3;

export function CourseFinder({ ready = [], pathsOpen = [], bundlesOpen = false }: { ready?: number[]; pathsOpen?: string[]; bundlesOpen?: boolean }) {
  const isReady = (num: number) => ready.includes(num);
  const [stage, setStage] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [goal, setGoal] = useState("");
  const [time, setTime] = useState("");
  const answered = [stage, interests.length ? "y" : "", goal, time].filter(Boolean).length;

  const result = useMemo(() => {
    if (!interests.length || !goal || !time) return null;
    const picks = interests.map((id) => INTERESTS.find((i) => i.id === id)!);
    const main = CAREER_PATHS.find((p) => p.slug === picks[0].paths[0])!;
    // Other picked fields first, then the first pick's second path.
    const altSlugs = [...picks.slice(1).map((p) => p.paths[0]), ...picks[0].paths.slice(1)];
    const alts = [...new Set(altSlugs)]
      .filter((s) => s !== main.slug)
      .map((s) => CAREER_PATHS.find((p) => p.slug === s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 3);
    const mixed = new Set(picks.map((p) => p.paths[0])).size > 1;
    const courses = main.courseNums.map(byNum);
    const skillOnly = goal === "skill";
    return { main, alts, mixed, courses, skillOnly };
  }, [interests, goal, time]);

  // Which of the suggested courses go to checkout. Reset whenever the suggestion changes.
  const suggestionKey = result ? `${result.main.slug}:${result.skillOnly}` : "";
  const [picked, setPicked] = useState<{ key: string; nums: number[] }>({ key: "", nums: [] });
  const chosen = result
    ? picked.key === suggestionKey
      ? picked.nums
      : result.skillOnly
        ? result.courses.filter((c) => isReady(c.num)).slice(0, 1).map((c) => c.num)
        : result.courses.filter((c) => isReady(c.num)).map((c) => c.num)
    : [];
  const toggle = (num: number) => {
    if (!isReady(num)) return;
    const next = chosen.includes(num) ? chosen.filter((n) => n !== num) : [...chosen, num];
    setPicked({ key: suggestionKey, nums: result ? result.courses.map((c) => c.num).filter((n) => next.includes(n)) : next });
  };

  const factor = PACE[time] ?? 1;
  const paced = (w: number) => Math.max(1, Math.ceil(w / factor));
  const chosenCourses = result ? result.courses.filter((c) => chosen.includes(c.num)) : [];
  const totalWeeks = chosenCourses.reduce((n, c) => n + paced(c.weeks), 0);
  const n = chosenCourses.length;
  // The Career Course bundle is sold only when every course in it is ready.
  const pathOpen = !!result && pathsOpen.includes(result.main.slug);
  const fullPath = pathOpen && !!result && n === result.courses.length;
  const readyInPath = result ? result.courses.filter((c) => isReady(c.num)).length : 0;
  const singlesInr = n * SINGLE_INR;
  const singlesUsd = n * SINGLE_USD;
  const singlesHref = `/checkout?plan=single&courses=${chosenCourses.map((c) => c.slug).join(",")}`;
  const pathHref = result ? `/checkout?plan=career_path&path=${result.main.slug}` : "#";

  return (
    <section id="course-finder" aria-labelledby="finder-title" className="mt-16 scroll-mt-6 overflow-hidden rounded-3xl bg-navy text-white">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="p-5 sm:p-10">
          <h2 id="finder-title" className="font-display text-2xl font-bold leading-tight sm:text-3xl"><T hi="Kaunsa course aapke liye sahi hai?" en="Which course is right for you?" /></h2>
          <p className="mt-2 max-w-xl text-sm text-[#C9CCE6] sm:text-base"><T hi="4 chhote sawaal. Jawab do, hum aapke interest aur goal ke hisaab se course ya bundle suggest karenge." en="4 quick questions. Answer them and we will suggest a course or bundle for your interest and goal." /></p>

          <fieldset className="mt-6 sm:mt-8">
            <legend className="font-display text-base font-semibold sm:text-lg">1. <T hi="Aap abhi kya karte ho?" en="What do you do right now?" /></legend>
            <Chips name="Aap abhi kya karte ho" options={STAGES} value={stage} onChange={setStage} />
          </fieldset>
          <fieldset className="mt-5 sm:mt-7">
            <legend className="font-display text-base font-semibold sm:text-lg">2. <T hi="Aapko kya pasand hai?" en="What do you enjoy?" /></legend>
            <p className="mt-1 text-sm text-[#C9CCE6]">
              <T hi={`${MAX_INTERESTS} tak chun sakte ho. Jo pehle chunoge, uske hisaab se main Career Course suggest hoga.`} en={`Pick up to ${MAX_INTERESTS}. The first one you pick sets the main Career Course.`} />
            </p>
            <MultiChips name="Aapko kya pasand hai" options={INTERESTS} value={interests} max={MAX_INTERESTS} onChange={setInterests} />
          </fieldset>
          <fieldset className="mt-5 sm:mt-7">
            <legend className="font-display text-base font-semibold sm:text-lg">3. <T hi="Course se kya chahiye?" en="What do you want from a course?" /></legend>
            <Chips name="Course se kya chahiye" options={GOALS} value={goal} onChange={setGoal} />
          </fieldset>
          <fieldset className="mt-5 sm:mt-7">
            <legend className="font-display text-base font-semibold sm:text-lg">4. <T hi="Roz kitna time de sakte ho?" en="How much time can you give daily?" /></legend>
            <Chips name="Roz kitna time" options={TIMES} value={time} onChange={setTime} />
          </fieldset>
        </div>

        <div className="bg-navy-2 p-5 sm:p-10" aria-live="polite">
          {!result ? (
            <div className="flex h-full flex-col justify-center">
              <p className="font-display text-xl font-semibold"><T hi="Aapka recommendation yahan aayega" en="Your recommendation will appear here" /></p>
              <p className="mt-2 text-sm text-[#C9CCE6]">{answered} / 4 <T hi="sawaal ho gaye. Sawaal 2, 3 aur 4 ke jawab zaroori hain." en="answered. Questions 2, 3 and 4 are required." /></p>
              <div className="mt-6 h-2 w-full rounded-full bg-navy-3" aria-hidden="true">
                <div className="h-2 rounded-full bg-coral transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(answered / 4) * 100}%` }} />
              </div>
            </div>
          ) : (
            <div>
              <p className="text-sm text-[#C9CCE6]"><T hi="Aapke liye sabse sahi" en="Best for you" /></p>
              <h3 className="mt-1 font-display text-2xl font-bold">{result.main.name} Career Course</h3>
              <p className="mt-1 text-sm text-[#C9CCE6]">Roles: {result.main.roles}</p>

              <p className="mt-4 text-sm font-semibold text-white"><T hi="Courses chuno (jo lena hai unpe tick rakho):" en="Choose courses (keep a tick on the ones you want):" /></p>
              <ul className="mt-2 space-y-2">
                {result.courses.map((c, i) => {
                  const on = chosen.includes(c.num);
                  const ok = isReady(c.num);
                  return (
                    <li key={c.num}>
                      <label className={`flex items-start gap-3 rounded-xl border p-3 text-sm transition-colors ${!ok ? "cursor-not-allowed border-navy-3 opacity-70" : on ? "cursor-pointer border-coral bg-navy" : "cursor-pointer border-navy-3 hover:border-coral"}`}>
                        <input type="checkbox" checked={on} disabled={!ok} onChange={() => toggle(c.num)} className="mt-0.5 h-5 w-5 shrink-0 accent-coral" />
                        <span className="flex-1">
                          <span className="font-semibold text-white">{i + 1}. {c.title}</span>
                          {!ok && <span className="ml-2 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-xs font-bold text-[#92400E]"><T hi="Jald aa raha hai" en="Coming soon" /></span>}
                          <span className="block text-[#C9CCE6]">
                            {paced(c.weeks)} <T hi="hafte" en="weeks" /> <T hi={`(roz ${TIME_LABEL[time]?.hi})`} en={`(${TIME_LABEL[time]?.en} a day)`} /> · {c.level}
                          </span>
                        </span>
                        <Link href={`/courses/${c.slug}`} className="shrink-0 text-xs font-semibold text-[#C9CCE6] underline-offset-2 hover:text-white hover:underline" onClick={(e) => e.stopPropagation()}>
                          <T hi="Details" en="Details" />
                        </Link>
                      </label>
                    </li>
                  );
                })}
              </ul>
              {n > 0 && (
                <p className="mt-2 text-sm text-[#C9CCE6]">
                  <T
                    hi={<>Roz <strong className="text-white">{TIME_LABEL[time]?.hi}</strong> dene pe {n} course lagbhag <strong className="text-white">{totalWeeks} hafte</strong> mein poore honge.</>}
                    en={<>At <strong className="text-white">{TIME_LABEL[time]?.en}</strong> a day, {n} course{n > 1 ? "s" : ""} take about <strong className="text-white">{totalWeeks} weeks</strong>.</>}
                  />
                </p>
              )}

              {n === 0 ? (
                <p className="mt-5 rounded-xl border border-navy-3 p-4 text-sm text-[#E2E4F3]">
                  {readyInPath === 0
                    ? <T hi="Is field ke courses abhi ban rahe hain. Kisi course ke 'Details' pe jaake 'Launch pe batana' dabao, launch pe email aayega." en="Courses in this field are still being built. Open a course's 'Details' and tap 'Notify me' to get an email at launch." />
                    : <T hi="Kam se kam ek course pe tick lagao." en="Tick at least one course." />}
                </p>
              ) : (
                <div className="mt-5 space-y-3">
                  {fullPath && (
                    <div className="rounded-2xl bg-white p-5 text-navy">
                      <p className="text-sm text-ink-2"><T hi={`Poora Career Course: ${n} courses, 1 saal access + expert career guidance`} en={`Full Career Course: ${n} courses, 1 year of access + expert career guidance`} /></p>
                      <p className="mt-1 font-display text-3xl font-bold">
                        <Money inr={path.inr.final} usd={path.usd.final} /> <span className="text-base font-medium text-ink-2"><T hi="GST shamil" en="incl. GST" /></span>
                      </p>
                      {singlesInr > PATH_INR && (
                        <p className="mt-1 text-sm text-ink-2">
                          <T hi="Alag-alag lene pe" en="Bought separately:" /> <Money inr={fmtInr(singlesInr)} usd={fmtUsd(singlesUsd)} />.{" "}
                          <T hi="Bundle mein" en="You save" /> <strong className="text-[#166534]"><Money inr={fmtInr(singlesInr - PATH_INR)} usd={fmtUsd(singlesUsd - PATH_USD)} /></strong> <T hi="bachat." en="with the bundle." />
                        </p>
                      )}
                      <Link href={pathHref} className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-coral-dark px-5 font-bold text-white">
                        <T hi="Yeh Career Course lo" en="Get this Career Course" />
                      </Link>
                    </div>
                  )}
                  <div className={`rounded-2xl p-5 ${fullPath ? "border border-navy-3 text-white" : "bg-white text-navy"}`}>
                    <p className={`text-sm ${fullPath ? "text-[#C9CCE6]" : "text-ink-2"}`}>
                      <T hi={`${n === 1 ? "Single course" : `${n} courses alag-alag`}, har course 6 mahine access`} en={`${n === 1 ? "Single course" : `${n} single courses`}, 6 months of access each`} />
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold">
                      <Money inr={fmtInr(singlesInr)} usd={fmtUsd(singlesUsd)} />{" "}
                      <span className={`text-sm font-medium ${fullPath ? "text-[#C9CCE6]" : "text-ink-2"}`}>
                        {n > 1 && <>({fmtInr(SINGLE_INR)} × {n}) · </>}<T hi="GST shamil" en="incl. GST" />
                      </span>
                    </p>
                    {pathOpen && !fullPath && result.courses.length - n > 0 && singlesInr + SINGLE_INR >= PATH_INR && (
                      <p className="mt-1 text-sm text-ink-2">
                        <T
                          hi={<>Sirf <strong>{fmtInr(PATH_INR - singlesInr)}</strong> aur mein poora path: saare {result.courses.length} courses, 1 saal access aur career guidance.</>}
                          en={<>Just <strong>{fmtInr(PATH_INR - singlesInr)}</strong> more gets the full path: all {result.courses.length} courses, 1 year of access and career guidance.</>}
                        />
                      </p>
                    )}
                    <Link
                      href={singlesHref}
                      className={`mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-2xl px-5 font-bold ${fullPath ? "border border-navy-3 text-white hover:border-coral" : "bg-coral-dark text-white"}`}
                    >
                      <T hi={n === 1 ? "Yeh course lo" : `Yeh ${n} courses lo`} en={n === 1 ? "Get this course" : `Get these ${n} courses`} />
                    </Link>
                  </div>
                </div>
              )}

              {result.alts.length > 0 && (
                <p className="mt-4 text-sm text-[#C9CCE6]">
                  <T hi="Yeh bhi dekho:" en="Also consider:" />{" "}
                  {result.alts.map((a, i) => (
                    <span key={a.slug}>
                      {i > 0 && ", "}
                      <Link href={`/career-courses#${a.slug}`} className="font-semibold text-white underline">{a.name}</Link>
                    </span>
                  ))}
                </p>
              )}
              {!pathOpen && readyInPath > 0 && (
                <p className="mt-3 text-sm text-[#C9CCE6]">
                  <T hi={`Poora ${result.main.name} Career Course (bundle) tab milega jab iske saare courses ready ho jayenge. Abhi ${readyInPath} course ready hai.`} en={`The full ${result.main.name} Career Course bundle opens when all its courses are ready. ${readyInPath} ready now.`} />
                </p>
              )}
              {bundlesOpen && result.mixed && (
                <p className="mt-2 text-sm text-[#C9CCE6]">
                  <T
                    hi={<>Alag-alag fields chuni hain? <strong className="text-white">Pick Any 10</strong> mein in sab fields ke courses mix karke le sakte ho.</>}
                    en={<>Picked different fields? With <strong className="text-white">Pick Any 10</strong> you can mix courses from all these fields.</>}
                  />
                </p>
              )}
              {stage && (
                <p className="mt-4 rounded-xl border border-navy-3 p-3 text-sm text-[#E2E4F3]">
                  <strong className="text-white"><T hi="Aapke liye tip:" en="Tip for you:" /></strong> <T {...STAGE_TIP[stage]} />
                </p>
              )}
{bundlesOpen && (
              <p className="mt-3 text-xs text-[#C9CCE6]">
                <T hi="Zyada courses chahiye? Pick Any 10:" en="Want more courses? Pick Any 10:" /> <Money inr={pick10.inr.final} usd={pick10.usd.final} /> (1 <T hi="saal" en="year" />) · <T hi={`Saare ${COURSES.length} courses, All-Access:`} en={`All ${COURSES.length} courses, All-Access:`} /> <Money inr={all.inr.final} usd={all.usd.final} /> (2 <T hi="saal" en="years" />). <T hi="Saare prices GST shamil." en="All prices incl. GST." />
              </p>
              )}
              <p className="mt-3 text-sm">
                <Link href={`/career-courses#${result.main.slug}`} className="font-semibold text-white underline-offset-2 hover:underline"><T hi="Career Course ki poori details dekho" en="See full Career Course details" /></Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
