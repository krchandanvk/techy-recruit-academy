"use client";
import { useEffect } from "react";

// Paid lesson pages: block copy, cut, right-click, drag, select-all, save and
// print shortcuts. Inputs and textareas (notes, task answers) keep working.
// This stops casual copying; it can't stop a screenshot, which is what the
// name watermark is for.
export function Protect() {
  useEffect(() => {
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest("input, textarea, [contenteditable='true']");
    const block = (e: Event) => { if (!isField(e.target)) e.preventDefault(); };
    const keys = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ["c", "x", "a", "s", "p", "u"].includes(k) && !isField(e.target)) e.preventDefault();
    };
    const evs = ["copy", "cut", "contextmenu", "dragstart", "selectstart"] as const;
    evs.forEach((ev) => document.addEventListener(ev, block));
    document.addEventListener("keydown", keys);
    return () => {
      evs.forEach((ev) => document.removeEventListener(ev, block));
      document.removeEventListener("keydown", keys);
    };
  }, []);
  return null;
}
