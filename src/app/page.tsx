import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CourseCard } from "@/components/CourseCard";
import { CourseFinder } from "@/components/home/CourseFinder";
import { CATEGORIES, COURSES, PHASE1_NUMS, byNum } from "@/data/courses";
import { COMPANY } from "@/lib/company";
import { PLANS, inr } from "@/lib/pricing";
import { T } from "@/components/T";

type B = { hi: string; en: string };

// The SAMJHO method: the same six steps in every lesson.
const SAMJHO: { letter: string; t: B; d: B }[] = [
  { letter: "S", t: { hi: "Story", en: "Story" }, d: { hi: "Ek asli kaam ki situation se shuru, taaki pata chale yeh kyun seekh rahe ho.", en: "Every lesson opens with a real work situation, so you know why it matters." } },
  { letter: "A", t: { hi: "Analogy", en: "Analogy" }, d: { hi: "Mushkil concept ko roz ki zindagi ki misaal se samjhaate hain.", en: "Hard ideas are explained through everyday examples." } },
  { letter: "M", t: { hi: "Mini chunks", en: "Mini chunks" }, d: { hi: "5 se 12 minute ke chhote videos. Roz 15 minute kaafi hai.", en: "Short 5 to 12 minute videos. 15 minutes a day is enough." } },
  { letter: "J", t: { hi: "Jaanch", en: "Check (Jaanch)" }, d: { hi: "Har lesson ke baad 3-5 sawaal ka quick quiz.", en: "A quick 3 to 5 question quiz after every lesson." } },
  { letter: "H", t: { hi: "Haath se apply", en: "Hands-on" }, d: { hi: "Practice task aur har course mein ek asli project.", en: "Practice tasks and a real project in every course." } },
  { letter: "O", t: { hi: "Over-time revision", en: "Over-time revision" }, d: { hi: "Din 1, 3, 7, 21 aur 60 pe revision reminder, taaki yaad rahe.", en: "Revision reminders on day 1, 3, 7, 21 and 60, so it sticks." } },
];

const INCLUDED: B[] = [
  { hi: "Hinglish aur English, dono mein videos", en: "Videos in both Hinglish and English" },
  { hi: "Quiz, practice tasks aur portfolio project", en: "Quizzes, practice tasks and a portfolio project" },
  { hi: "Apne notes, sirf aapke liye", en: "Private notes, just for you" },
  { hi: "Daily study reminder (email, WhatsApp opt-in)", en: "Daily study reminders (email, WhatsApp if you opt in)" },
  { hi: "Free certificate, QR code se verify hone wala", en: "Free certificate you can verify with a QR code" },
  { hi: "Resume, LinkedIn aur interview guidance", en: "Resume, LinkedIn and interview guidance" },
  { hi: "7 ya 15 mahine ka access, apni speed se", en: "7 or 15 months of access, at your own pace" },
];

const JOURNEY: { t: B; d: B }[] = [
  { t: { hi: "Course ya path chuno", en: "Pick a course or path" }, d: { hi: "Course Finder se ya category se. Price GST ke saath checkout se pehle dikhega.", en: "Use the Course Finder or browse by category. You see the full price with GST before you pay." } },
  { t: { hi: "Roz 15 minute seekho", en: "Learn 15 minutes a day" }, d: { hi: "Chhote videos, phone ya laptop pe. Reminder aapko track pe rakhega.", en: "Short videos on phone or laptop. Reminders keep you on track." } },
  { t: { hi: "Project banao", en: "Build a project" }, d: { hi: "Har course ka ek project, jo aap resume aur interview mein dikha sakte ho.", en: "Every course has a project you can show on your resume and in interviews." } },
  { t: { hi: "Test do, certificate lo", en: "Pass the test, get certified" }, d: { hi: "Final test 60%+ pe certificate. Fir career guidance ke saath job ki taiyari.", en: "Score 60%+ on the final test to get your certificate, then prepare for jobs with career guidance." } },
];

const FAQ: { q: B; a: B }[] = [
  { q: { hi: "Kya mujhe course samajh aayega? Mera background alag hai.", en: "Will I understand the course if my background is different?" }, a: { hi: "Beginner courses zero se shuru hote hain. Har concept story aur misaal se samjhaaya jaata hai, aur Hinglish ya English, jo aapko aasaan lage.", en: "Beginner courses start from zero. Every concept is explained with a story and an example, in Hinglish or English, whichever is easier for you." } },
  { q: { hi: "Kya job ki guarantee hai?", en: "Do you guarantee a job?" }, a: { hi: "Nahi, koi bhi honest institute job guarantee nahi de sakta. Hum wahi skills sikhaate hain jo companies maangti hain, project aur certificate dete hain, aur recruiter ki nazar se resume aur interview guidance dete hain. Aap chaho toh apna profile Techy Recruit ke recruiters ke saath share kar sakte ho.", en: "No. No honest institute can guarantee a job. We teach the skills companies ask for, give you a project and a certificate, and guide your resume and interviews from a recruiter's view. You can also choose to share your profile with Techy Recruit's recruiters." } },
  { q: { hi: "Course kitne din chalega?", en: "How long does a course take?" }, a: { hi: "Har course ki avadhi course page pe likhi hai (2 se 20 hafte). Plan 7 mahine (6 + 1 free) ya 15 mahine (12 + 3 free) ka hota hai, toh aaram se apni speed pe poora kar sakte ho.", en: "Each course page shows its length (2 to 20 weeks). Plans last 7 months (6 + 1 free) or 15 months (12 + 3 free), so you can finish at your own pace." } },
  { q: { hi: "Refund milega?", en: "Can I get a refund?" }, a: { hi: "Price market se bahut kam hai, isliye purchase final hai. Isliye kharidne se pehle free preview lessons dekho aur course page padho. Agar payment do baar kat jaye ya payment ke baad access na mile, toh paise poore wapas milte hain.", en: "Prices are far below market rates, so purchases are final. Please watch the free preview lessons and read the course page before buying. If you are charged twice, or pay and do not get access, you get the full amount back." } },
  { q: { hi: "Certificate ki value kya hai?", en: "What is the certificate worth?" }, a: { hi: "Yeh Techy Recruit ka skill certificate hai, jo final test pass karne pe milta hai. Har certificate pe QR code hota hai, jisse koi bhi employer hamari website pe verify kar sakta hai. Yeh government ya university degree nahi hai.", en: "It is a Techy Recruit skill certificate, issued when you pass the final test. Each certificate has a QR code any employer can verify on our website. It is not a government or university degree." } },
  { q: { hi: "Payment safe hai? GST bill milega?", en: "Is payment safe? Do I get a GST invoice?" }, a: { hi: "Payment Razorpay se hota hai: UPI, card, net banking. Hum card ya UPI details store nahi karte. Har payment ka GST invoice milta hai.", en: "Payments go through Razorpay: UPI, cards and net banking. We never store your card or UPI details. You get a GST invoice for every payment." } },
  { q: { hi: "Plan khatam hone ke baad kya hoga?", en: "What happens when my plan ends?" }, a: { hi: "Course lock ho jayega, lekin aapki progress, notes aur certificate safe rahenge. Renew karte hi wahin se shuru kar sakte ho.", en: "The course locks, but your progress, notes and certificate stay safe. Renew and continue where you left off." } },
];

const TRUST: { t: B; d: B; href: string; label: B }[] = [
  { t: { hi: "Registered company", en: "Registered company" }, d: { hi: `${COMPANY.legalName}, GSTIN ${COMPANY.gstin}, 2022 se GST registered.`, en: `${COMPANY.legalName}, GSTIN ${COMPANY.gstin}, GST registered since 2022.` }, href: "/contact", label: { hi: "Company details", en: "Company details" } },
  { t: { hi: "Recruiters ne banaya", en: "Built by recruiters" }, d: { hi: "Techy Recruit IT aur non-IT hiring karti hai. Syllabus asli job descriptions se banta hai.", en: "Techy Recruit hires for IT and non-IT roles. The syllabus comes from real job descriptions." }, href: COMPANY.mainSite, label: { hi: "Techy Recruit dekho", en: "Visit Techy Recruit" } },
  { t: { hi: "Certificate verify hota hai", en: "Verifiable certificates" }, d: { hi: "Har certificate pe QR code. Employer ek click mein check kar sakta hai.", en: "Every certificate has a QR code employers can check in one click." }, href: "/verify", label: { hi: "Verify page", en: "Verify page" } },
  { t: { hi: "Saaf price, koi chhupa charge nahi", en: "Clear prices, no hidden charges" }, d: { hi: "GST ke saath poori rakam payment se pehle dikhti hai. Har payment ka GST invoice.", en: "You see the full amount with GST before paying, and get a GST invoice." }, href: "/pricing", label: { hi: "Pricing", en: "Pricing" } },
  { t: { hi: "Safe payment", en: "Secure payments" }, d: { hi: "Razorpay se UPI, card aur net banking. Card ya UPI details hum store nahi karte.", en: "UPI, cards and net banking through Razorpay. We never store card or UPI details." }, href: "/legal/privacy", label: { hi: "Privacy policy", en: "Privacy policy" } },
  { t: { hi: "Likhi hui policies", en: "Written policies" }, d: { hi: "Refund, delivery aur privacy ke saaf niyam, aur shikayat ke liye Grievance Officer.", en: "Clear refund, delivery and privacy rules, and a Grievance Officer for complaints." }, href: "/legal/refund", label: { hi: "Refund policy", en: "Refund policy" } },
];

export default function Home() {
  const launch = PHASE1_NUMS.map(byNum);
  const single = PLANS.find((p) => p.type === "single")!;
  const path = PLANS.find((p) => p.type === "path")!;
  const pick5 = PLANS.find((p) => p.type === "pick5")!;
  const all = PLANS.find((p) => p.type === "all")!;
  const perCourse = [
    { name: "Single course", note: { hi: "1 course", en: "1 course" }, price: single.price["6m"], each: single.price["6m"] },
    { name: "Career Path", note: { hi: "4 courses tak + bonus path certificate", en: "Up to 4 courses + bonus path certificate" }, price: path.price["6m"], each: Math.round(path.price["6m"] / 4), best: true },
    { name: "Pick Any 5", note: { hi: "koi bhi 5 courses", en: "any 5 courses" }, price: pick5.price["6m"], each: Math.round(pick5.price["6m"] / 5) },
    { name: "All-Access", note: { hi: `saare ${COURSES.length} courses`, en: `all ${COURSES.length} courses` }, price: all.price["6m"], each: Math.round(all.price["6m"] / COURSES.length) },
  ];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4">
        {/* Hero */}
        <section className="relative mt-6 overflow-hidden rounded-3xl bg-coral px-6 py-12 sm:px-10">
          <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#F4897E]" />
          <span className="relative inline-block rounded-full bg-navy px-3 py-1.5 text-xs font-bold text-white"><T hi="Jaldi launch ho raha hai" en="Launching soon" /></span>
          <h1 className="relative mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            <T hi={`${COURSES.length} career courses. Job-ready skills, apni language mein.`} en={`${COURSES.length} career courses. Job-ready skills, in the language you think in.`} />
          </h1>
          <p className="relative mt-3 max-w-2xl text-lg leading-relaxed">
            <T
              hi={`Recruiters ke banaye courses, Hinglish aur English mein. Roz 15 minute, har course ke saath project aur free certificate. Shuruaat ${inr(single.price["6m"])} + GST se.`}
              en={`Courses built by recruiters, in Hinglish and English. 15 minutes a day, a project and a free certificate with every course. From ${inr(single.price["6m"])} + GST.`}
            />
          </p>
          <div className="relative mt-6 flex flex-wrap gap-3">
            <a href="#course-finder" className="inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white"><T hi="Mera course dhundho" en="Find my course" /></a>
            <Link href="/courses" className="inline-flex min-h-12 items-center rounded-2xl bg-white px-6 font-bold text-navy"><T hi="Saare courses dekho" en="Browse all courses" /></Link>
          </div>
        </section>

        {/* How a course works */}
        <section aria-labelledby="journey-title" className="mt-14">
          <h2 id="journey-title" className="font-display text-2xl font-bold sm:text-3xl"><T hi="Course kaise chalta hai" en="How a course works" /></h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map(({ t, d }, i) => (
              <li key={t.en} className="relative border-t-4 border-coral pt-4">
                <span className="font-display text-sm font-bold text-coral-text">Step {i + 1}</span>
                <h3 className="mt-1 font-display text-lg font-bold"><T {...t} /></h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-2"><T {...d} /></p>
              </li>
            ))}
          </ol>
        </section>

        {/* SAMJHO + what's included */}
        <section aria-labelledby="method-title" className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 sm:p-8">
            <h2 id="method-title" className="font-display text-2xl font-bold"><T hi="Har lesson ek hi tareeke se: SAMJHO" en="Every lesson, one method: SAMJHO" /></h2>
            <p className="mt-1 text-sm text-ink-2"><T hi="Ratne ki jagah samajhne pe zor. Har course mein yahi 6 steps." en="Understanding over memorising. The same 6 steps in every course." /></p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {SAMJHO.map(({ letter, t, d }) => (
                <li key={letter} className="flex gap-3">
                  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-lg font-bold text-coral">{letter}</span>
                  <div>
                    <h3 className="font-semibold"><T {...t} /></h3>
                    <p className="text-sm leading-relaxed text-ink-2"><T {...d} /></p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[20px] bg-coral-tint p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold"><T hi="Har course mein kya milta hai" en="What every course includes" /></h2>
            <ul className="mt-5 space-y-3">
              {INCLUDED.map((t) => (
                <li key={t.en} className="flex gap-3 text-sm leading-relaxed">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="mt-0.5 shrink-0 text-coral-text" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                  <span><T {...t} /></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CourseFinder />

        {/* Launch courses */}
        <section className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-bold sm:text-3xl"><T hi="Sabse pehle launch hone wale courses" en="Launching first" /></h2>
            <Link href="/courses" className="text-sm font-semibold text-coral-text"><T hi={`Saare ${COURSES.length} courses dekho`} en={`See all ${COURSES.length} courses`} /></Link>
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
          <h2 id="value-title" className="font-display text-2xl font-bold sm:text-3xl"><T hi="Jitne zyada courses, utna sasta" en="More courses, lower cost per course" /></h2>
          <p className="mt-1 text-ink-2"><T hi="6 + 1 mahine ke plan pe ek course ki asli keemat. Saare prices + GST." en="Real cost per course on the 6 + 1 month plan. All prices + GST." /></p>
          <div className="card mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs text-ink-3">
                <tr><th className="p-4">Plan</th><th className="p-4"><T hi="Kya milega" en="What you get" /></th><th className="p-4">Price</th><th className="p-4"><T hi="Ek course ka padta hai" en="Cost per course" /></th></tr>
              </thead>
              <tbody>
                {perCourse.map((r) => (
                  <tr key={r.name} className={`border-t border-slate-100 ${r.best ? "bg-coral-tint" : ""}`}>
                    <td className="p-4 font-bold">{r.name}{r.best && <span className="ml-2 rounded-full bg-navy px-2 py-0.5 text-[11px] font-semibold text-white">Best value</span>}</td>
                    <td className="p-4 text-ink-2"><T {...r.note} /></td>
                    <td className="p-4 font-semibold">{inr(r.price)}</td>
                    <td className="p-4 font-display text-lg font-bold">{inr(r.each)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink-3"><T hi="Career Path mein 3 ya 4 courses hote hain; upar 4 courses ke hisaab se." en="A Career Path has 3 or 4 courses; the table assumes 4." /> <Link href="/pricing" className="underline"><T hi="Poori pricing" en="Full pricing" /></Link></p>
        </section>

        {/* Trust */}
        <section aria-labelledby="trust-title" className="mt-16 grid gap-8 rounded-3xl bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 id="trust-title" className="font-display text-2xl font-bold sm:text-3xl"><T hi="Bharosa kyun karein" en="Why you can trust us" /></h2>
            <p className="mt-2 leading-relaxed text-ink-2">
              <T
                hi="Hum ek registered recruitment company hain jo roz companies ke liye hiring karti hai. Isliye pata hai ki interview mein kya poocha jaata hai, aur courses wahi sikhaate hain."
                en="We are a registered recruitment company that hires for companies every day. We know what interviews ask, and our courses teach exactly that."
              />
            </p>
          </div>
          <ul className="divide-y divide-slate-100">
            {TRUST.map(({ t, d, href, label }) => (
              <li key={t.en} className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1 py-4 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1 basis-64">
                  <h3 className="font-semibold"><T {...t} /></h3>
                  <p className="text-sm leading-relaxed text-ink-2"><T {...d} /></p>
                </div>
                <a href={href} className="text-sm font-semibold text-coral-text underline-offset-2 hover:underline"><T {...label} /></a>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mt-16">
          <h2 id="faq-title" className="font-display text-2xl font-bold sm:text-3xl"><T hi="Aapke sawaal" en="Your questions" /></h2>
          <div className="mt-5 space-y-3">
            {FAQ.map(({ q, a }) => (
              <details key={q.en} className="card group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral">
                  <span><T {...q} /></span>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-2"><T {...a} /></p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-coral px-6 py-10 sm:px-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl"><T hi="Aaj free account banao" en="Create your free account today" /></h2>
            <p className="mt-2 leading-relaxed"><T hi="Account banane ka koi charge nahi. Launch hote hi free preview lessons aur launch offer sabse pehle aapko milega." en="Creating an account is free. You will be first to get free preview lessons and the launch offer." /></p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/login" className="inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white"><T hi="Free account banao" en="Create free account" /></Link>
            <a href="#course-finder" className="inline-flex min-h-12 items-center rounded-2xl bg-white px-6 font-bold text-navy"><T hi="Course dhundho" en="Find a course" /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
