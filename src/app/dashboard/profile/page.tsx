import type { Metadata } from "next";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { INDIAN_STATES } from "@/lib/states";
import { STUDENT_NAV } from "../nav";
import { updateProfile } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";

export const metadata: Metadata = { title: "Profile", robots: { index: false } };

const field = "mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser("/dashboard/profile");
  const { saved } = await searchParams;
  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/profile" title="Profile"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      {saved && <p role="status" className="mb-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm text-[#166534]">Profile save ho gaya.</p>}
      <form action={updateProfile} className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2">
        <label className="text-sm font-semibold sm:col-span-2">
          Pura naam (certificate pe yahi chhapega)
          <input name="name" defaultValue={user.name} required maxLength={80} className={field} />
        </label>
        <label className="text-sm font-semibold">
          Email
          <input value={user.email} disabled className={`${field} bg-page text-ink-3`} />
        </label>
        <label className="text-sm font-semibold">
          Mobile
          <input name="mobile" type="tel" defaultValue={user.mobile ?? ""} placeholder="+91" className={field} />
        </label>
        <label className="text-sm font-semibold">
          State (GST bill ke liye)
          <select name="state" defaultValue={user.state ?? ""} className={field}>
            <option value="">Chuno</option>
            {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Course language
          <select name="languagePref" defaultValue={user.languagePref} className={field}>
            <option value="hinglish">Hinglish</option>
            <option value="english">English</option>
          </select>
        </label>
        <label className="text-sm font-semibold">
          Daily study reminder ka time (khaali chhodo toh roz ka reminder nahi aayega)
          <input name="reminderTime" type="time" defaultValue={user.reminderTime ?? ""} className={field} />
        </label>
        <div className="space-y-3 sm:col-span-2">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="emailReminders" defaultChecked={user.emailReminders} className="mt-1 h-4 w-4" />
            <span>Email pe reminders bhejo (roz ka study reminder, kuch din padhai na hone pe, aur course expiry se pehle)</span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="whatsappOptIn" defaultChecked={user.whatsappOptIn} className="mt-1 h-4 w-4" />
            <span>WhatsApp pe study reminder bhejo</span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="talentPoolOptIn" defaultChecked={user.talentPoolOptIn} className="mt-1 h-4 w-4" />
            <span>Mera profile Techy Recruit ki hiring team ke saath share karo (job opportunities ke liye)</span>
          </label>
        </div>
        <div className="sm:col-span-2">
          <SubmitButton className="inline-flex min-h-12 items-center rounded-xl bg-coral-dark px-6 font-bold text-white">Save karo</SubmitButton>
        </div>
      </form>
    </AppShell>
  );
}
