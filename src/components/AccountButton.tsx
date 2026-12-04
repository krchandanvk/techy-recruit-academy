"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { T } from "@/components/T";

// Public pages are static, so the header can't know on the server who is
// logged in. Supabase keeps the session in a readable "sb-<project>-auth-token"
// cookie (possibly split as .0/.1), so checking for it is enough to swap the
// button. No Supabase library here: it would add ~70 kB to every public page.
// If the session has expired, /dashboard simply redirects to /login.
const hasSession = () => document.cookie.split(";").some((c) => /^\s*sb-[^=]+-auth-token(\.\d+)?=./.test(c));

export function AccountButton() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => setSignedIn(hasSession()), []);

  const cls = "inline-flex min-h-11 items-center rounded-xl bg-coral-dark px-4 text-sm font-bold text-white";
  return signedIn ? (
    <Link href="/dashboard" className={cls}><T hi="Mera dashboard" en="My dashboard" /></Link>
  ) : (
    <Link href="/login" className={cls}><T hi="Login / Sign up" en="Log in / Sign up" /></Link>
  );
}
