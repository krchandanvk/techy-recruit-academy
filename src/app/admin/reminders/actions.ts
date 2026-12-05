"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";
import { runReminders } from "@/lib/reminders";

export async function sendRemindersNow() {
  const admin = await requireRole(MANAGER_ROLES, "/admin/reminders");
  const c = await runReminders(new Date(), { hourly: false });
  await prisma.auditLog.create({ data: { adminId: admin.id, action: "reminders.run", details: c, reason: "manual run from admin" } });
  revalidatePath("/admin/reminders");
  redirect(`/admin/reminders?sent=${c.sent}&failed=${c.failed}`);
}
