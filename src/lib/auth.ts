import { redirect } from "next/navigation";
import type { Role, User } from "@prisma/client";
import { prisma } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";

export const STAFF_ROLES: Role[] = ["SUPER_ADMIN", "ADMIN", "EDITOR"];
export const MANAGER_ROLES: Role[] = ["SUPER_ADMIN", "ADMIN"];

function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/** Only allow same-site relative paths after login (blocks open redirects). */
export function safeNext(next: string | null | undefined, fallback = "/dashboard"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}

/**
 * The logged-in academy user, or null. On first login the Supabase auth user
 * is copied into our User table; emails listed in ADMIN_EMAILS become SUPER_ADMIN.
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();
  if (!authUser?.email) return null;

  const email = authUser.email.toLowerCase();
  const isAdminEmail = adminEmails().includes(email);
  const meta = authUser.user_metadata ?? {};
  const name = String(meta.full_name ?? meta.name ?? email.split("@")[0]);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    if (isAdminEmail && existing.role !== "SUPER_ADMIN") {
      return prisma.user.update({ where: { id: existing.id }, data: { role: "SUPER_ADMIN" } });
    }
    return existing;
  }
  return prisma.user.create({
    data: { id: authUser.id, email, name, role: isAdminEmail ? "SUPER_ADMIN" : "STUDENT" },
  });
}

export async function requireUser(next = "/dashboard"): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}

export async function requireRole(roles: Role[], next = "/admin"): Promise<User> {
  const user = await requireUser(next);
  if (!roles.includes(user.role)) redirect("/dashboard?denied=1");
  return user;
}

export function isStaff(user: Pick<User, "role">) {
  return STAFF_ROLES.includes(user.role);
}
