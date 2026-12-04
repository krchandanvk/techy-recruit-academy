"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const callback = () =>
    `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: callback(), shouldCreateUser: true },
    });
    setBusy(false);
    if (error) {
      setMsg(error.status === 429 ? "Bahut zyada try ho gaye. Thodi der baad dobara karo." : error.message);
      return;
    }
    setStep("code");
  }

  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: code.trim(), type: "email" });
    setBusy(false);
    if (error) {
      setMsg("Code galat hai ya expire ho gaya. Email wala link bhi use kar sakte ho.");
      return;
    }
    router.replace(next);
    router.refresh();
  }

  async function google() {
    setBusy(true);
    setMsg(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callback() },
    });
    if (error) {
      setBusy(false);
      setMsg("Google login abhi set up nahi hua hai. Email se login karo.");
    }
  }

  const input =
    "mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";
  const primary =
    "mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-coral-dark px-4 font-bold text-white disabled:opacity-60";

  return (
    <div className="mt-6">
      {step === "email" ? (
        <form onSubmit={sendLink}>
          <label htmlFor="email" className="text-sm font-semibold">Email</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aapka@email.com"
            className={input}
          />
          <button type="submit" disabled={busy} className={primary}>
            {busy ? "Bhej rahe hain..." : "Login link bhejo"}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyCode}>
          <p className="rounded-xl bg-page px-4 py-3 text-sm text-ink-2">
            <strong className="text-navy">{email}</strong> pe email bheja hai. Email mein diye link pe click karo,
            ya email mein 6-digit code ho toh yahan daalo.
          </p>
          <label htmlFor="code" className="mt-4 block text-sm font-semibold">6-digit code</label>
          <input
            id="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6,8}"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`${input} tracking-[0.4em]`}
          />
          <button type="submit" disabled={busy || code.length < 6} className={primary}>
            {busy ? "Check ho raha hai..." : "Login karo"}
          </button>
          <button
            type="button"
            onClick={() => { setStep("email"); setCode(""); setMsg(null); }}
            className="mt-3 w-full text-sm text-coral-text underline"
          >
            Email badlo ya dobara bhejo
          </button>
        </form>
      )}

      <div className="my-5 flex items-center gap-3 text-xs text-ink-3">
        <span className="h-px flex-1 bg-slate-200" /> ya <span className="h-px flex-1 bg-slate-200" />
      </div>
      <button
        type="button"
        onClick={google}
        disabled={busy}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 font-semibold text-navy disabled:opacity-60"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z" />
          <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" />
          <path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7H2.1a11 11 0 0 0 0 10z" />
          <path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z" />
        </svg>
        Google se continue karo
      </button>
      {msg && <p role="alert" className="mt-4 text-sm text-coral-text">{msg}</p>}
    </div>
  );
}
