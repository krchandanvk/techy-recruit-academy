"use client";
import { useEffect } from "react";

// Remembers an affiliate / referral code from ?ref=CODE for 30 days.
export function RefCapture() {
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref && /^[A-Za-z0-9_-]{2,30}$/.test(ref)) {
      document.cookie = `tra_ref=${ref.toUpperCase()}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
    }
  }, []);
  return null;
}
