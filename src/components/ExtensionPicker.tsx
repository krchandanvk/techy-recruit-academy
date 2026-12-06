"use client";
import { T } from "@/components/T";
import { inr } from "@/lib/pricing";
import { addMonthsSafe, extensionLabel } from "@/lib/extensions";

export type ExtensionOption = { months: number; price: number };

const fmtDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/**
 * Optional Learning Access Extension. "No extension" is always the default;
 * a paid option is only ever chosen by the student.
 */
export default function ExtensionPicker({
  options, value, onChange, startIso, baseMonths, name = "extension",
}: {
  options: ExtensionOption[];
  value: number;
  onChange: (months: number) => void;
  /** Date the access is counted from (now, or the current expiry when extending). */
  startIso: string;
  /** Months already included before any extension (0 when extending existing access). */
  baseMonths: number;
  name?: string;
}) {
  if (!options.length) return null;
  const start = new Date(startIso);
  const expiry = (ext: number) => fmtDate(addMonthsSafe(start, baseMonths + ext));
  const card =
    "relative flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 bg-white px-4 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy/40";
  const on = "border-navy bg-[#EEF0FB]";
  const off = "border-slate-200 hover:border-slate-300";

  return (
    <fieldset className="mt-5">
      <legend className="font-display text-lg font-bold">
        <T hi="Seekhne ke liye aur time chahiye?" en="Need More Time to Learn?" />
      </legend>
      <p className="mt-1 text-sm text-ink-2">
        <T
          hi="Apna learning access badhao aur apni speed se skills banate raho."
          en="Extend your learning access and continue building your skills at your own pace."
        />
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label className={`${card} ${value === 0 ? on : off} sm:col-span-2`}>
          <span className="flex items-center gap-3">
            <input type="radio" name={name} value={0} checked={value === 0} onChange={() => onChange(0)} className="h-4 w-4 shrink-0 accent-navy" />
            <span>
              <span className="block font-semibold"><T hi="Extension nahi chahiye" en="No extension" /></span>
              <span className="block text-xs text-ink-3"><T hi={`Access ${expiry(0)} tak`} en={`Access till ${expiry(0)}`} /></span>
            </span>
          </span>
          <span className="font-semibold text-ink-3">{inr(0)}</span>
        </label>
        {options.map((o) => (
          <label key={o.months} className={`${card} ${value === o.months ? on : off} ${o.months === 24 ? "sm:col-span-2" : ""}`}>
            <span className="flex items-center gap-3">
              <input type="radio" name={name} value={o.months} checked={value === o.months} onChange={() => onChange(o.months)} className="h-4 w-4 shrink-0 accent-navy" />
              <span>
                <span className="block font-semibold">
                  + <T {...extensionLabel(o.months)} />
                  {o.months === 24 && (
                    <span className="ml-2 rounded-full bg-page px-2 py-0.5 text-xs font-semibold text-ink-2">
                      <T hi="Sabse zyada flexibility" en="Maximum flexibility" />
                    </span>
                  )}
                </span>
                <span className="block text-xs text-ink-3"><T hi={`Access ${expiry(o.months)} tak`} en={`Access till ${expiry(o.months)}`} /></span>
              </span>
            </span>
            <span className="font-display text-base font-bold tabular-nums">+ {inr(o.price)}</span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-xs text-ink-3">
        <T
          hi="Optional hai. Extension aapke current expiry ke baad judta hai; progress, notes, tests aur certificates waise hi rehte hain. Price mein GST shamil."
          en="Optional. The extension is added after your current expiry; progress, notes, tests and certificates stay as they are. Prices include GST."
        />
      </p>
    </fieldset>
  );
}
