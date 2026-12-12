"use client";
import { useEffect, useState } from "react";

export type Lang = "hi" | "en";
export const LANG_KEY = "tra-lang";

export function applyLang(lang: Lang) {
  const html = document.documentElement;
  if (lang === "en") html.dataset.lang = "en";
  else delete html.dataset.lang;
  html.lang = lang === "en" ? "en" : "hi-Latn";
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
  document.cookie = `${LANG_KEY}=${lang}; path=/; max-age=31536000; samesite=lax`;
  window.dispatchEvent(new CustomEvent("tra-lang", { detail: lang }));
}

/** Current language for client components (for placeholders and other attributes). */
export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>("hi");
  useEffect(() => {
    setLang(document.documentElement.dataset.lang === "en" ? "en" : "hi");
    const on = (e: Event) => setLang((e as CustomEvent<Lang>).detail);
    window.addEventListener("tra-lang", on);
    return () => window.removeEventListener("tra-lang", on);
  }, []);
  return lang;
}

export function LangSwitch({ dark = true }: { dark?: boolean }) {
  const lang = useLang();
  const base = "min-h-9 whitespace-nowrap rounded-full px-3 text-xs font-bold transition-colors";
  const on = dark ? "bg-page text-navy" : "bg-navy text-white";
  const off = dark ? "text-[#E2E4F3] hover:text-white" : "text-ink-2 hover:text-navy";
  return (
    <div
      role="group"
      aria-label="Language / Bhasha"
      className={`inline-flex items-center gap-0.5 rounded-full p-0.5 ${dark ? "bg-navy-2" : "bg-page"}`}
    >
      <button type="button" aria-pressed={lang === "hi"} onClick={() => applyLang("hi")} className={`${base} ${lang === "hi" ? on : off}`}>
        Hinglish
      </button>
      <button type="button" aria-pressed={lang === "en"} onClick={() => applyLang("en")} className={`${base} ${lang === "en" ? on : off}`}>
        English
      </button>
    </div>
  );
}
