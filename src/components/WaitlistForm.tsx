"use client";
import { useActionState } from "react";
import { T } from "@/components/T";
import { joinWaitlist, type WaitlistState } from "@/app/waitlist/actions";

export function WaitlistForm({ courseNum }: { courseNum: number }) {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, {});
  if (state.ok) {
    return (
      <p role="status" className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-sm font-semibold text-[#166534]">
        <T hi="Ho gaya! Course launch hote hi aapko email karenge." en="Done! We'll email you as soon as the course launches." />
      </p>
    );
  }
  return (
    <form action={action} className="mt-4">
      <input type="hidden" name="courseNum" value={courseNum} />
      <label htmlFor="wl-email" className="text-sm font-semibold"><T hi="Launch pe batana" en="Tell me at launch" /></label>
      <input id="wl-email" name="email" type="email" required autoComplete="email" placeholder="aapka@email.com"
        className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 px-3" />
      {state.error && (
        <p role="alert" className="mt-1 text-sm text-[#B91C1C]">
          {state.error === "email" ? <T hi="Sahi email daalo." en="Enter a valid email." /> : <T hi="Abhi save nahi hua, dobara try karo." en="Couldn't save, please try again." />}
        </p>
      )}
      <button disabled={pending} className="mt-3 min-h-12 w-full rounded-2xl bg-navy font-bold text-white disabled:opacity-60">
        <T hi="Mujhe email karo" en="Email me" />
      </button>
    </form>
  );
}
