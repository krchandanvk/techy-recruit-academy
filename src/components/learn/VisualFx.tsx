"use client";
import { useEffect } from "react";

/**
 * Plays the step-by-step reveal of lesson visuals when they scroll into view,
 * and wires the Replay buttons. Without JavaScript everything is simply shown
 * (the hidden state only applies once <html> has the fx-ready class).
 */
export function VisualFx() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("fx-ready");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("vx-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.25 },
    );
    document.querySelectorAll("[data-fx]").forEach((el) => io.observe(el));
    const onClick = (ev: MouseEvent) => {
      const btn = (ev.target as HTMLElement).closest("[data-replay]");
      const fig = btn?.closest("[data-fx]");
      if (!fig) return;
      fig.classList.remove("vx-in");
      void (fig as HTMLElement).offsetWidth; // restart the transition
      requestAnimationFrame(() => fig.classList.add("vx-in"));
    };
    document.addEventListener("click", onClick);
    return () => { io.disconnect(); document.removeEventListener("click", onClick); root.classList.remove("fx-ready"); };
  }, []);
  return null;
}
