import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/SiteChrome";
import { getCurrentUser, safeNext } from "@/lib/auth";
import LoginForm from "./LoginForm";
import { T } from "@/components/T";
import { LangSwitch } from "@/components/LangSwitch";

export const metadata: Metadata = { title: "Login", robots: { index: false } };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;
  const target = safeNext(next);
  if (await getCurrentUser()) redirect(target);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <Logo />
            <span className="font-display text-lg font-bold text-navy">Techy Recruit Academy</span>
          </Link>
          <LangSwitch dark={false} />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold"><T hi="Login / Sign up" en="Log in / Sign up" /></h1>
        <p className="mt-1 text-sm text-ink-2">
          <T hi="Password ki zarurat nahi. Email daalo, hum login link bhejenge." en="No password needed. Enter your email and we will send you a login link." />
        </p>
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">
            <T hi="Login link expire ho gaya ya galat tha. Dobara try karo." en="The login link has expired or is invalid. Please try again." />
          </p>
        )}
        <LoginForm next={target} />
        <p className="mt-6 text-xs leading-relaxed text-ink-3">
          <T
            hi={<>Login karke aap hamari <Link href="/legal/terms" className="text-coral-text underline">Terms</Link> aur <Link href="/legal/privacy" className="text-coral-text underline">Privacy Policy</Link> se sehmat hain.</>}
            en={<>By logging in you agree to our <Link href="/legal/terms" className="text-coral-text underline">Terms</Link> and <Link href="/legal/privacy" className="text-coral-text underline">Privacy Policy</Link>.</>}
          />
        </p>
      </div>
    </main>
  );
}
