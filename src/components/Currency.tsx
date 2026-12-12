"use client";
import { useEffect, useState } from "react";
import type { Currency } from "@/lib/pricing";

export const CUR_KEY = "tra-cur";

export function applyCurrency(cur: Currency) {
  const html = document.documentElement;
  if (cur === "USD") html.dataset.cur = "usd";
  else delete html.dataset.cur;
  try { localStorage.setItem(CUR_KEY, cur); } catch {}
  window.dispatchEvent(new CustomEvent("tra-cur", { detail: cur }));
}

/** Current display currency for client components. */
export function useCurrency(): Currency {
  const [cur, setCur] = useState<Currency>("INR");
  useEffect(() => {
    setCur(document.documentElement.dataset.cur === "usd" ? "USD" : "INR");
    const on = (e: Event) => setCur((e as CustomEvent<Currency>).detail);
    window.addEventListener("tra-cur", on);
    return () => window.removeEventListener("tra-cur", on);
  }, []);
  return cur;
}

/**
 * INR ₹ | USD $ pill toggle. Like the language switch it only flips an
 * attribute on <html>; every <Money> on the page swaps instantly, pages stay
 * static, and the choice is remembered.
 */
export function CurrencySwitch({ dark = true }: { dark?: boolean }) {
  const cur = useCurrency();
  const base = "min-h-9 whitespace-nowrap rounded-full px-3 text-xs font-bold tabular-nums transition-colors";
  const on = dark ? "bg-page text-navy" : "bg-navy text-white";
  const off = dark ? "text-[#E2E4F3] hover:text-white" : "text-ink-2 hover:text-navy";
  return (
    <div role="group" aria-label="Currency" className={`inline-flex items-center gap-0.5 rounded-full p-0.5 ${dark ? "bg-navy-2" : "bg-page"}`}>
      <button type="button" aria-pressed={cur === "INR"} onClick={() => applyCurrency("INR")} className={`${base} ${cur === "INR" ? on : off}`}>INR ₹</button>
      <button type="button" aria-pressed={cur === "USD"} onClick={() => applyCurrency("USD")} className={`${base} ${cur === "USD" ? on : off}`}>USD $</button>
    </div>
  );
}
