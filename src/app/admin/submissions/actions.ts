"use server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES } from "@/lib/auth";

export async function reviewSubmission(fd: FormData) {
  const admin = await requireRole(STAFF_ROLES);
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  if (!["approved", "redo"].includes(status)) return;
  const feedback = String(fd.get("feedback") ?? "").trim().slice(0, 2000) || null;
  const sub = await prisma.submission.update({ where: { id }, data: { status, feedback, reviewedAt: new Date() } });
  await prisma.auditLog.create({
    data: { adminId: admin.id, action: "submission.review", details: { id, status, lessonId: sub.lessonId, userId: sub.userId }, reason: `Marked project ${status}` },
  });
  revalidatePath("/admin/submissions");
}
