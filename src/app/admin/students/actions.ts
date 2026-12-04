"use server";
import { revalidatePath } from "next/cache";
import type { Role } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const ROLES: Role[] = ["STUDENT", "EDITOR", "ADMIN", "SUPER_ADMIN"];

/** Give a student a course without payment (scholarship, partner, support case). */
export async function grantAccess(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const userId = s(fd, "userId");
  const courseNum = Number.parseInt(s(fd, "courseNum"), 10);
  const months = Math.min(Math.max(Number.parseInt(s(fd, "months"), 10) || 0, 1), 15);
  const reason = s(fd, "reason").slice(0, 300);
  if (!reason || !Number.isFinite(courseNum)) return;
  await prisma.course.findUniqueOrThrow({ where: { num: courseNum } });

  const startAt = new Date();
  const expiryAt = new Date(startAt);
  expiryAt.setMonth(expiryAt.getMonth() + months);
  await prisma.$transaction([
    prisma.entitlement.create({ data: { userId, courseNum, source: "ADMIN_GRANT", startAt, expiryAt } }),
    prisma.auditLog.create({
      data: { adminId: admin.id, action: "access.grant", targetUserId: userId, details: { courseNum, months }, reason },
    }),
  ]);
  revalidatePath(`/admin/students/${userId}`);
}

export async function revokeAccess(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "entitlementId");
  const reason = s(fd, "reason").slice(0, 300) || "Revoked by admin";
  const ent = await prisma.entitlement.update({ where: { id }, data: { status: "REVOKED" } });
  await prisma.auditLog.create({
    data: { adminId: admin.id, action: "access.revoke", targetUserId: ent.userId, details: { courseNum: ent.courseNum }, reason },
  });
  revalidatePath(`/admin/students/${ent.userId}`);
}

/** Only a Super Admin can change roles, and never their own. */
export async function changeRole(fd: FormData) {
  const admin = await requireRole(["SUPER_ADMIN"]);
  const userId = s(fd, "userId");
  const role = s(fd, "role") as Role;
  if (!ROLES.includes(role) || userId === admin.id) return;
  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { role } }),
    prisma.auditLog.create({
      data: { adminId: admin.id, action: "user.role", targetUserId: userId, details: { role }, reason: s(fd, "reason") || `Role set to ${role}` },
    }),
  ]);
  revalidatePath(`/admin/students/${userId}`);
  revalidatePath("/admin/students");
}
