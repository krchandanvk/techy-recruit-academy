import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/SiteChrome";
import { getCurrentUser, safeNext } from "@/lib/auth";
import LoginForm from "./LoginForm";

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
        <Link href="/" className="flex items-center gap-2 no-underline">
          <Logo />
          <span className="font-display text-lg font-bold text-navy">Techy Recruit Academy</span>
        </Link>
        <h1 className="mt-6 font-display text-2xl font-bold">Login / Sign up</h1>
        <p className="mt-1 text-sm text-ink-2">
          Password ki zarurat nahi. Email daalo, hum login link aur code bhejenge.
        </p>
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text">
            Login link expire ho gaya ya galat tha. Dobara try karo.
          </p>
        )}
        <LoginForm next={target} />
        <p className="mt-6 text-xs leading-relaxed text-ink-3">
          Login karke aap hamari <Link href="/legal/terms" className="text-coral-text underline">Terms</Link> aur{" "}
          <Link href="/legal/privacy" className="text-coral-text underline">Privacy Policy</Link> se sehmat hain.
        </p>
      </div>
    </main>
  );
}
