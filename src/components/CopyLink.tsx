"use client";
import { useState } from "react";

export function CopyLink({ value, label = "Copy" }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <input readOnly value={value} onFocus={(e) => e.currentTarget.select()} aria-label="Referral link"
        className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-page px-4 font-mono text-sm" />
      <button
        type="button"
        onClick={async () => {
          try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 2000); } catch { /* select-and-copy still works */ }
        }}
        className="min-h-11 rounded-xl bg-navy px-5 text-sm font-bold text-white"
      >
        {done ? "Copied ✓" : label}
      </button>
    </div>
  );
}
