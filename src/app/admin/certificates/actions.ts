"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";

/** Revoke a certificate (fraud, cheating, wrong issue). A reason is compulsory and logged. */
export async function revokeCertificate(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES, "/admin/certificates");
  const id = String(fd.get("id") ?? "").trim();
  const reason = String(fd.get("reason") ?? "").trim().slice(0, 300);
  if (!id || reason.length < 5) redirect("/admin/certificates?error=reason");
  const cert = await prisma.certificate.findUnique({ where: { id } });
  if (!cert) redirect("/admin/certificates?error=missing");
  await prisma.certificate.update({ where: { id }, data: { status: "revoked", revokedNote: reason } });
  await prisma.auditLog.create({ data: { adminId: admin.id, action: "certificate.revoke", targetUserId: cert.userId, details: { id }, reason } });
  revalidatePath("/admin/certificates");
  redirect("/admin/certificates?saved=1");
}
