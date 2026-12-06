"use client";
import { useEffect, useState } from "react";
import { T } from "@/components/T";

/**
 * Share a course. For a logged-in learner the link carries their invite code
 * (?invite=CODE): when a friend buys through it, the learner earns a reward.
 */
export function ShareCourse({ slug, title }: { slug: string; title: string }) {
  const [refCode, setRefCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("https://academy.techyrecruit.com");

  useEffect(() => {
    setOrigin(window.location.origin);
    fetch("/api/me").then((r) => r.json()).then((d) => setRefCode(d.refCode ?? null)).catch(() => {});
  }, []);

  const link = `${origin}/courses/${slug}${refCode ? `?invite=${refCode}` : ""}`;
  const text = `${title}: Techy Recruit Academy ka job-ready course, Hinglish aur English mein. Dekho: ${link}`;

  async function share() {
    if (navigator.share) {
      try { await navigator.share({ title, text, url: link }); return; } catch { /* cancelled */ }
    }
    copy();
  }
  async function copy() {
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  }

  return (
    <div className="rounded-2xl border border-slate-300 bg-white p-4">
      <p className="font-semibold"><T hi="Dost ke saath share karo" en="Share with a friend" /></p>
      {refCode ? (
        <p className="mt-1 text-sm text-ink-2">
          <T
            hi="Dost aapke link se course khareede toh aapko reward: agli kharid pe 10% off, ya kisi plan pe 1 mahina extra."
            en="If a friend buys through your link, you get a reward: 10% off your next purchase, or 1 extra month on a plan."
          />
        </p>
      ) : (
        <p className="mt-1 text-sm text-ink-2">
          <T hi="Login karke share karo, toh dost ke enroll hone pe aapko reward milega." en="Log in before sharing to earn a reward when a friend enrolls." />
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={share} className="inline-flex min-h-11 items-center rounded-xl bg-navy px-4 text-sm font-bold text-white">
          <T hi="Share karo" en="Share" />
        </button>
        <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white">
          WhatsApp
        </a>
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold">
          {copied ? <T hi="Copy ho gaya" en="Copied" /> : <T hi="Link copy karo" en="Copy link" />}
        </button>
      </div>
    </div>
  );
}
