import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser, isStaff } from "@/lib/auth";
import { testEligibility, TEST } from "@/lib/certificates";
import { AppShell } from "@/components/AppShell";
import { SubmitButton } from "@/components/SubmitButton";
import { T } from "@/components/T";
import { STUDENT_NAV } from "@/app/dashboard/nav";
import { startTest } from "../actions";

export const metadata: Metadata = { title: "Certificate test", robots: { index: false } };
export const dynamic = "force-dynamic";

const ERR: Record<string, { hi: string; en: string }> = {
  locked: { hi: "Test abhi unlock nahi hua. Neeche ki shartein poori karo.", en: "The test isn't unlocked yet. Complete the steps below." },
  cooldown: { hi: "Agla attempt 24 ghante baad.", en: "Your next attempt opens after 24 hours." },
  passed: { hi: "Aap yeh test pass kar chuke ho.", en: "You have already passed this test." },
  not_found: { hi: "Course nahi mila.", en: "Course not found." },
};

const when = (d: Date) => d.toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

export default async function TestHome({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ error?: string }> }) {
  const { slug } = await params;
  const { error } = await searchParams;
  const user = await requireUser(`/test/${slug}`);
  const e = await testEligibility(user, slug);
  if (!e) notFound();
  const n = Math.min(TEST.maxQuestions, e.poolSize);
  const err = error ? ERR[error] ?? ERR.locked : null;

  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/certificates" title="Certificate test"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-coral-text">#{e.course.num}</p>
        <h2 className="font-display text-2xl font-bold">{e.course.title}</h2>
        <p className="mt-2 text-ink-2">
          <T
            hi={`Final test: ${n} random sawaal, ${n} minute. Pass ke liye ${TEST.passPercent}%. Pass hote hi certificate turant milega. Attempts unlimited, par do attempts ke beech ${TEST.cooldownHours} ghante.`}
            en={`Final test: ${n} random questions, ${n} minutes. ${TEST.passPercent}% to pass. Your certificate is issued the moment you pass. Unlimited attempts, with ${TEST.cooldownHours} hours between attempts.`}
          />
        </p>

        {err && <p role="alert" className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]"><T {...err} /></p>}

        {e.certificateId ? (
          <div className="card mt-6 p-6">
            <p className="font-display text-xl font-bold text-[#166534]"><T hi="Badhai ho! Aap pass ho chuke ho." en="Congratulations! You have passed." /></p>
            <Link href={`/certificate/${e.certificateId}`} className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-navy px-6 font-bold text-white">
              <T hi="Certificate dekho" en="View certificate" />
            </Link>
          </div>
        ) : (
          <>
            <ul className="card mt-6 divide-y divide-slate-100 p-2">
              {e.checks.map((c) => (
                <li key={c.key} className="flex items-start gap-3 px-3 py-3 text-sm">
                  <span aria-hidden="true" className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-xs font-bold ${c.ok ? "bg-[#DCFCE7] text-[#166534]" : "bg-slate-100 text-ink-3"}`}>{c.ok ? "✓" : "•"}</span>
                  <span className={c.ok ? "" : "text-ink-2"}><T hi={c.hi} en={c.en} /></span>
                  <span className="sr-only">{c.ok ? "done" : "pending"}</span>
                </li>
              ))}
            </ul>

            {e.staffBypass && (
              <p className="mt-3 rounded-xl bg-page px-4 py-3 text-xs text-ink-2">
                <T hi="Aap staff ho, isliye shartein poori na hone pe bhi test check kar sakte ho (sirf QA ke liye)." en="You are staff, so you can try the test without meeting the conditions (QA only)." />
              </p>
            )}
            {e.poolSize < TEST.minQuestions && (
              <p className="mt-3 rounded-xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]">
                <T hi="Is course ka question bank abhi tayaar ho raha hai. Test jaldi khulega." en="This course's question bank is still being prepared. The test opens soon." />
              </p>
            )}
            {e.cooldownUntil && (
              <p className="mt-3 rounded-xl bg-page px-4 py-3 text-sm">
                <T
                  hi={`Pichhla score ${e.lastScore}%. Agla attempt ${when(e.cooldownUntil)} ke baad. Tab tak kamzor lessons revise karo.`}
                  en={`Last score ${e.lastScore}%. Next attempt after ${when(e.cooldownUntil)}. Revise your weak lessons until then.`}
                />
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              {e.openAttemptId ? (
                <Link href={`/test/${slug}/attempt/${e.openAttemptId}`} className="inline-flex min-h-12 items-center rounded-2xl bg-coral-dark px-6 font-bold text-white">
                  <T hi="Chalu test jaari rakho" en="Resume your test" />
                </Link>
              ) : e.ready ? (
                <form action={startTest}>
                  <input type="hidden" name="slug" value={slug} />
                  <SubmitButton className="inline-flex min-h-12 items-center rounded-2xl bg-coral-dark px-6 font-bold text-white">
                    <T hi="Test shuru karo" en="Start the test" />
                  </SubmitButton>
                </form>
              ) : null}
              <Link href={`/learn/${slug}`} className="inline-flex min-h-12 items-center rounded-2xl border border-slate-200 bg-white px-6 font-semibold">
                <T hi="Course pe wapas" en="Back to course" />
              </Link>
            </div>

            <ul className="mt-6 list-disc space-y-1 pl-5 text-xs text-ink-3">
              <li><T hi="Test ke dauraan tab ya window badalna record hota hai." en="Switching tabs or windows during the test is recorded." /></li>
              <li><T hi="Time khatam hone pe test apne aap submit ho jayega." en="The test submits itself when time runs out." /></li>
              <li><T hi={`${TEST.distinctionPercent}%+ aur capstone project submit = "With Distinction" certificate.`} en={`${TEST.distinctionPercent}%+ and the capstone project submitted = a "With Distinction" certificate.`} /></li>
            </ul>
          </>
        )}
      </div>
    </AppShell>
  );
}
