import Link from "next/link";
import type { User } from "@prisma/client";
import { Logo } from "@/components/SiteChrome";

export type NavItem = { href: string; label: string; icon: keyof typeof ICONS; soon?: boolean };

// Simple stroke icons (24px grid) so the sidebar needs no icon library.
const ICONS = {
  home: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5",
  search: "M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM21 21l-5-5",
  award: "M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM8.5 14 7 21l5-3 5 3-1.5-7",
  briefcase: "M3 8h18v12H3zM8 8V5h8v3M3 13h18",
  gift: "M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9c-1.5-3-5-3-5-1s3 1 5 1zm0 0c1.5-3 5-3 5-1s-3 1-5 1z",
  user: "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21a8 8 0 0 1 16 0",
  users: "M9 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3",
  cart: "M3 4h2l2.5 11h11L21 7H6.2M9 20a1 1 0 1 0 0 .1M18 20a1 1 0 1 0 0 .1",
  tag: "M3 12V4h8l10 10-8 8zM7.5 7.5h.01",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  settings: "M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  repeat: "M4 12a8 8 0 0 1 13.7-5.7L20 8M20 4v4h-4M20 12a8 8 0 0 1-13.7 5.7L4 16M4 20v-4h4",
  inbox: "M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
} as const;

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

const ROLE_LABEL: Record<User["role"], string> = {
  STUDENT: "Student",
  EDITOR: "Editor",
  ADMIN: "Admin",
  SUPER_ADMIN: "Super Admin",
};

export function AppShell({
  user,
  nav,
  active,
  title,
  extraLink,
  children,
}: {
  user: User;
  nav: NavItem[];
  active: string;
  title: string;
  extraLink?: { href: string; label: string };
  children: React.ReactNode;
}) {
  const initials = user.name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-navy text-[#E2E4F3] md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col">
        <div className="flex items-center gap-2 px-4 py-3 md:px-5 md:py-5">
          <Logo />
          <Link href="/" className="font-display text-base font-bold text-coral no-underline">
            Techy Recruit Academy
          </Link>
        </div>
        <nav aria-label={title} className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-visible">
          {nav.map((n) => {
            const isActive = active === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-sm no-underline ${
                  isActive ? "bg-page font-semibold text-navy" : "hover:bg-navy-2 hover:text-white"
                }`}
              >
                <Icon name={n.icon} />
                <span>{n.label}</span>
                {n.soon && (
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${isActive ? "bg-coral-tint text-coral-text" : "bg-navy-3 text-[#E2E4F3]"}`}>
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="hidden border-t border-navy-3 px-5 py-4 md:block">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral text-sm font-bold text-navy">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{user.name}</p>
              <p className="text-xs">{ROLE_LABEL[user.role]}</p>
            </div>
          </div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 md:px-8">
          <h1 className="font-display text-lg font-bold md:text-xl">{title}</h1>
          <div className="flex items-center gap-2 text-sm">
            {extraLink && (
              <Link href={extraLink.href} className="rounded-xl px-3 py-2 font-semibold text-coral-text">
                {extraLink.label}
              </Link>
            )}
            <form action="/auth/signout" method="post">
              <button className="min-h-10 rounded-xl border border-slate-200 px-3 font-semibold text-navy">Logout</button>
            </form>
          </div>
        </header>
        <main className="px-4 py-5 md:px-8 md:py-6">{children}</main>
      </div>
    </div>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="card p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-3">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-xs text-ink-3">{hint}</p>}
    </div>
  );
}

export function SoonPanel({ title, phase, points }: { title: string; phase: string; points: string[] }) {
  return (
    <div className="card max-w-2xl p-6">
      <span className="rounded-full bg-coral-tint px-3 py-1 text-xs font-bold text-coral-text">{phase}</span>
      <h2 className="mt-3 font-display text-xl font-bold">{title}</h2>
      <p className="mt-1 text-sm text-ink-2">Yeh section PRD plan ke agle phase mein ban raha hai. Ismein yeh hoga:</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-2">
        {points.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}
