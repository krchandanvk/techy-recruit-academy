import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/T";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { checkUnsubToken } from "@/lib/reminders";
import { setReminders } from "./actions";

export const metadata: Metadata = { title: "Reminder emails", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ u?: string; t?: string; done?: string; bad?: string }> }) {
  const { u = "", t = "", done, bad } = await searchParams;
  const ok = !bad && checkUnsubToken(u, t);
  const btn = "inline-flex min-h-12 items-center rounded-2xl px-6 font-bold";

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-xl px-4">
        <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm">
          <h1 className="font-display text-2xl font-bold"><T hi="Reminder emails" en="Reminder emails" /></h1>
          {!ok ? (
            <p className="mt-3 text-ink-2">
              <T hi="Yeh link sahi nahi hai ya purana ho gaya hai. Login karke profile se reminders band karo." en="This link is invalid or outdated. Log in and turn reminders off in your profile." />{" "}
              <Link href="/dashboard/profile" className="font-bold underline"><T hi="Profile kholo" en="Open profile" /></Link>
            </p>
          ) : done === "off" ? (
            <>
              <p className="mt-3 text-ink-2"><T hi="Ho gaya. Ab aapko study, inactivity aur expiry reminder emails nahi aayenge. Payment aur invoice wale emails aate rahenge." en="Done. You won't get study, inactivity or expiry reminder emails any more. Payment and invoice emails still come." /></p>
              <form action={setReminders} className="mt-5">
                <input type="hidden" name="u" value={u} /><input type="hidden" name="t" value={t} /><input type="hidden" name="on" value="1" />
                <button className={`${btn} border border-slate-300 bg-white`}><T hi="Galti se hua? Reminders wapas chalu karo" en="Mistake? Turn reminders back on" /></button>
              </form>
            </>
          ) : (
            <>
              {done === "on" && <p className="mt-3 font-semibold text-[#166534]"><T hi="Reminders wapas chalu ho gaye." en="Reminders are back on." /></p>}
              <p className="mt-3 text-ink-2"><T hi="Kya aap study, inactivity aur course expiry ke reminder emails band karna chahte ho?" en="Do you want to stop study, inactivity and course expiry reminder emails?" /></p>
              <form action={setReminders} className="mt-5">
                <input type="hidden" name="u" value={u} /><input type="hidden" name="t" value={t} /><input type="hidden" name="on" value="0" />
                <button className={`${btn} bg-navy text-white`}><T hi="Haan, reminders band karo" en="Yes, stop reminders" /></button>
              </form>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
