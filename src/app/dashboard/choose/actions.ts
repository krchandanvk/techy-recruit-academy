"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { claimCredit } from "@/lib/orders";
import { byNum } from "@/data/courses";

export async function chooseCourse(fd: FormData) {
  const user = await requireUser("/dashboard/choose");
  const num = Number.parseInt(String(fd.get("num") ?? ""), 10);
  if (!byNum(num)) redirect("/dashboard/choose");
  const r = await claimCredit(user.id, num);
  revalidatePath("/dashboard");
  redirect(r.ok ? `/dashboard?picked=${num}` : `/dashboard/choose?error=${r.reason}`);
}
