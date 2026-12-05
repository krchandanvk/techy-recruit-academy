"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { INDIAN_STATES } from "@/lib/states";

export async function updateProfile(formData: FormData) {
  const user = await requireUser("/dashboard/profile");
  const str = (k: string) => String(formData.get(k) ?? "").trim();

  const name = str("name").slice(0, 80);
  const mobile = str("mobile").replace(/[^\d+]/g, "").slice(0, 15);
  const state = str("state");
  const languagePref = str("languagePref") === "english" ? "english" : "hinglish";
  const reminderTime = /^\d{2}:\d{2}$/.test(str("reminderTime")) ? str("reminderTime") : null;

  await prisma.user.update({
    where: { id: user.id },
    data: {
      name: name || user.name,
      mobile: mobile || null,
      state: INDIAN_STATES.includes(state) ? state : null,
      languagePref,
      reminderTime,
      whatsappOptIn: formData.get("whatsappOptIn") === "on",
      emailReminders: formData.get("emailReminders") === "on",
      talentPoolOptIn: formData.get("talentPoolOptIn") === "on",
    },
  });
  revalidatePath("/dashboard");
  redirect("/dashboard/profile?saved=1");
}
