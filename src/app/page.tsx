import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CourseCard } from "@/components/CourseCard";
import { CourseFinder } from "@/components/home/CourseFinder";
import { CATEGORIES, COURSES, PHASE1_NUMS, byNum } from "@/data/courses";
import { COMPANY } from "@/lib/company";
import { PLANS, inr } from "@/lib/pricing";

// The SAMJHO method: the same six steps in every lesson.
const SAMJHO = [
  ["S", "Story", "Ek asli kaam ki situation se shuru, taaki pata chale yeh kyun seekh rahe ho."],
  ["A", "Analogy", "Mushkil concept ko roz ki zindagi ki misaal se samjhaate hain."],
  ["M", "Mini chunks", "5 se 12 minute ke chhote videos. Roz 15 minute kaafi hai."],
  ["J", "Jaanch", "Har lesson ke baad 3-5 sawaal ka quick quiz."],
  ["H", "Haath se apply", "Practice task aur har course mein ek asli project."],
  ["O", "Over-time revision", "Din 1, 3, 7, 21 aur 60 pe revision reminder, taaki yaad rahe."],
] as const;

const INCLUDED = [
  "Hinglish aur English, dono mein videos",
  "Quiz, practice tasks aur portfolio project",
  "Apne notes, sirf aapke liye",
  "Daily study reminder (email, WhatsApp opt-in)",
  "Free certificate, QR code se verify hone wala",
  "Resume, LinkedIn aur interview guidance",
  "7 ya 15 mahine ka access, apni speed se",
];

const JOURNEY = [
  ["Course ya path chuno", "Course Finder se ya category se. Price GST ke saath checkout se pehle dikhega."],
  ["Roz 15 minute seekho", "Chhote videos, phone ya laptop pe. Reminder aapko track pe rakhega."],
  ["Project banao", "Har course ka ek project, jo aap resume aur interview mein dikha sakte ho."],
  ["Test do, certificate lo", "Final test 60%+ pe certificate. Fir career guidance ke saath job ki taiyari."],
] as const;

const FAQ = [
  ["Kya mujhe course samajh aayega? Mera background alag hai.", "Beginner courses zero se shuru hote hain. Har concept story aur misaal se samjhaaya jaata hai, aur Hinglish ya English, jo aapko aasaan lage."],
  ["Kya job ki guarantee hai?", "Nahi, koi bhi honest institute job guarantee nahi de sakta. Hum wahi skills sikhaate hain jo companies maangti hain, project aur certificate dete hain, aur recruiter ki nazar se resume aur interview guidance dete hain. Aap chaho toh apna profile Techy Recruit ke recruiters ke saath share kar sakte ho."],
  ["Course kitne din chalega?", "Har course ki avadhi course page pe likhi hai (2 se 20 hafte). Plan 7 mahine (6 + 1 free) ya 15 mahine (12 + 3 free) ka hota hai, toh aaram se apni speed pe poora kar sakte ho."],
  ["Refund milega?", "Price market se bahut kam hai, isliye purchase final hai. Isliye kharidne se pehle free preview lessons dekho aur course page padho. Agar payment do baar kat jaye ya payment ke baad access na mile, toh paise poore wapas milte hain."],
  ["Certificate ki value kya hai?", "Yeh Techy Recruit ka skill certificate hai, jo final test pass karne pe milta hai. Har certificate pe QR code hota hai, jisse koi bhi employer hamari website pe verify kar sakta hai. Yeh government ya university degree nahi hai."],
  ["Payment safe hai? GST bill milega?", "Payment Razorpay se hota hai: UPI, card, net banking. Hum card ya UPI details store nahi karte. Har payment ka GST invoice milta hai."],
  ["Plan khatam hone ke baad kya hoga?", "Course lock ho jayega, lekin aapki progress, notes aur certificate safe rahenge. Renew karte hi wahin se shuru kar sakte ho."],
] as const;

export default function Home() {
  const launch = PHASE1_NUMS.map(byNum);
  const single = PLANS.find((p) => p.type === "single")!;
  const path = PLANS.find((p) => p.type === "path")!;
  const pick5 = PLANS.find((p) => p.type === "pick5")!;
  const all = PLANS.find((p) => p.type === "all")!;
  const perCourse = [
    { name: "Single course", note: "1 course", price: single.price["6m"], each: single.price["6m"] },
    { name: "Career Path", note: "4 courses tak + bonus path certificate", price: path.price["6m"], each: Math.round(path.price["6m"] / 4), best: true },
    { name: "Pick Any 5", note: "koi bhi 5 courses", price: pick5.price["6m"], each: Math.round(pick5.price["6m"] / 5) },
    { name: "All-Access", note: "saare 50 courses", price: all.price["6m"], each: Math.round(all.price["6m"] / 50) },
  ];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4">
        {/* Hero */}
        <section className="relative mt-6 overflow-hidden rounded-3xl bg-coral px-6 py-12 sm:px-10">
          <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#F4897E]" />
          <span className="relative inline-block rounded-full bg-navy px-3 py-1.5 text-xs font-bold text-white">Jaldi launch ho raha hai</span>
          <h1 className="relative mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            50 career courses. Job-ready skills, apni language mein.
          </h1>
          <p className="relative mt-3 max-w-2xl text-lg leading-relaxed">
            Recruiters ke banaye courses, Hinglish aur English mein. Roz 15 minute, har course ke saath project aur free certificate. Shuruaat {inr(single.price["6m"])} + GST se.
          </p>
          <div className="relative mt-6 flex flex-wrap gap-3">
            <a href="#course-finder" className="inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white">Mera course dhundho</a>
            <Link href="/courses" className="inline-flex min-h-12 items-center rounded-2xl bg-white px-6 font-bold text-navy">Saare courses dekho</Link>
          </div>
        </section>

        {/* How a course works */}
        <section aria-labelledby="journey-title" className="mt-14">
          <h2 id="journey-title" className="font-display text-2xl font-bold sm:text-3xl">Course kaise chalta hai</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map(([t, d], i) => (
              <li key={t} className="relative border-t-4 border-coral pt-4">
                <span className="font-display text-sm font-bold text-coral-text">Step {i + 1}</span>
                <h3 className="mt-1 font-display text-lg font-bold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* SAMJHO + what's included */}
        <section aria-labelledby="method-title" className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 sm:p-8">
            <h2 id="method-title" className="font-display text-2xl font-bold">Har lesson ek hi tareeke se: SAMJHO</h2>
            <p className="mt-1 text-sm text-ink-2">Ratne ki jagah samajhne pe zor. Har course mein yahi 6 steps.</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {SAMJHO.map(([letter, t, d]) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-lg font-bold text-coral">{letter}</span>
                  <div>
                    <h3 className="font-semibold">{t}</h3>
                    <p className="text-sm leading-relaxed text-ink-2">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[20px] bg-coral-tint p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold">Har course mein kya milta hai</h2>
            <ul className="mt-5 space-y-3">
              {INCLUDED.map((t) => (
                <li key={t} className="flex gap-3 text-sm leading-relaxed">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="mt-0.5 shrink-0 text-coral-text" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CourseFinder />

        {/* Launch courses */}
        <section className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Sabse pehle launch hone wale courses</h2>
            <Link href="/courses" className="text-sm font-semibold text-coral-text">Saare {COURSES.length} courses dekho</Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {launch.map((c) => <CourseCard key={c.num} course={c} />)}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/courses?category=${c.id}`} className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold shadow-sm">
                {c.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Value: per-course cost */}
        <section aria-labelledby="value-title" className="mt-16">
          <h2 id="value-title" className="font-display text-2xl font-bold sm:text-3xl">Jitne zyada courses, utna sasta</h2>
          <p className="mt-1 text-ink-2">6 + 1 mahine ke plan pe ek course ki asli keemat. Saare prices + GST.</p>
          <div className="card mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs text-ink-3">
                <tr><th className="p-4">Plan</th><th className="p-4">Kya milega</th><th className="p-4">Price</th><th className="p-4">Ek course ka padta hai</th></tr>
              </thead>
              <tbody>
                {perCourse.map((r) => (
                  <tr key={r.name} className={`border-t border-slate-100 ${r.best ? "bg-coral-tint" : ""}`}>
                    <td className="p-4 font-bold">{r.name}{r.best && <span className="ml-2 rounded-full bg-navy px-2 py-0.5 text-[11px] font-semibold text-white">Best value</span>}</td>
                    <td className="p-4 text-ink-2">{r.note}</td>
                    <td className="p-4 font-semibold">{inr(r.price)}</td>
                    <td className="p-4 font-display text-lg font-bold">{inr(r.each)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink-3">Career Path mein 3 ya 4 courses hote hain; upar 4 courses ke hisaab se. <Link href="/pricing" className="underline">Poori pricing</Link></p>
        </section>

        {/* Trust */}
        <section aria-labelledby="trust-title" className="mt-16 grid gap-8 rounded-3xl bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 id="trust-title" className="font-display text-2xl font-bold sm:text-3xl">Bharosa kyun karein</h2>
            <p className="mt-2 leading-relaxed text-ink-2">
              Hum ek registered recruitment company hain jo roz companies ke liye hiring karti hai. Isliye pata hai ki interview mein kya poocha jaata hai, aur courses wahi sikhaate hain.
            </p>
          </div>
          <ul className="divide-y divide-slate-100">
            {[
              ["Registered company", `${COMPANY.legalName}, GSTIN ${COMPANY.gstin}, 2022 se GST registered.`, "/contact", "Company details"],
              ["Recruiters ne banaya", "Techy Recruit IT aur non-IT hiring karti hai. Syllabus asli job descriptions se banta hai.", COMPANY.mainSite, "Techy Recruit dekho"],
              ["Certificate verify hota hai", "Har certificate pe QR code. Employer ek click mein check kar sakta hai.", "/verify", "Verify page"],
              ["Saaf price, koi chhupa charge nahi", "GST ke saath poori rakam payment se pehle dikhti hai. Har payment ka GST invoice.", "/pricing", "Pricing"],
              ["Safe payment", "Razorpay se UPI, card aur net banking. Card ya UPI details hum store nahi karte.", "/legal/privacy", "Privacy policy"],
              ["Likhi hui policies", "Refund, delivery aur privacy ke saaf niyam, aur shikayat ke liye Grievance Officer.", "/legal/refund", "Refund policy"],
            ].map(([t, d, href, label]) => (
              <li key={t} className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1 py-4 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1 basis-64">
                  <h3 className="font-semibold">{t}</h3>
                  <p className="text-sm leading-relaxed text-ink-2">{d}</p>
                </div>
                <a href={href} className="text-sm font-semibold text-coral-text underline-offset-2 hover:underline">{label}</a>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mt-16">
          <h2 id="faq-title" className="font-display text-2xl font-bold sm:text-3xl">Aapke sawaal</h2>
          <div className="mt-5 space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="card group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral">
                  {q}
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-2">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-coral px-6 py-10 sm:px-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Aaj free account banao</h2>
            <p className="mt-2 leading-relaxed">Account banane ka koi charge nahi. Launch hote hi free preview lessons aur launch offer sabse pehle aapko milega.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/login" className="inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white">Free account banao</Link>
            <a href="#course-finder" className="inline-flex min-h-12 items-center rounded-2xl bg-white px-6 font-bold text-navy">Course dhundho</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
