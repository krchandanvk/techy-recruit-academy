"use client";
import { useEffect } from "react";

// Remembers an affiliate code (?ref=CODE) and a friend's invite code (?invite=CODE) for 30 days.
export function RefCapture() {
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref && /^[A-Za-z0-9_-]{2,30}$/.test(ref)) {
      document.cookie = `tra_ref=${ref.toUpperCase()}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
    }
    // Invite-a-friend links: ?invite=CODE
    const invite = new URLSearchParams(window.location.search).get("invite");
    if (invite && /^[A-Za-z0-9]{4,20}$/.test(invite)) {
      document.cookie = `tra_invite=${invite.toUpperCase()}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
    }
  }, []);
  return null;
}
