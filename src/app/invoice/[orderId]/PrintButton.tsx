"use client";
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="min-h-11 rounded-xl bg-navy px-5 text-sm font-bold text-white">
      Print / Save as PDF
    </button>
  );
}
