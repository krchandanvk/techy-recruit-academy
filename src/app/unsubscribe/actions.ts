"use server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { checkUnsubToken } from "@/lib/reminders";

export async function setReminders(fd: FormData) {
  const u = String(fd.get("u") ?? "");
  const t = String(fd.get("t") ?? "");
  const on = fd.get("on") === "1";
  if (!checkUnsubToken(u, t)) redirect("/unsubscribe?bad=1");
  await prisma.user.updateMany({ where: { id: u }, data: { emailReminders: on } });
  redirect(`/unsubscribe?u=${encodeURIComponent(u)}&t=${encodeURIComponent(t)}&done=${on ? "on" : "off"}`);
}
