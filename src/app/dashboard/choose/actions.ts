"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { claimCredit } from "@/lib/orders";
import { byNum } from "@/data/courses";
import { getReadyNums } from "@/lib/availability";

export async function chooseCourse(fd: FormData) {
  const user = await requireUser("/dashboard/choose");
  const num = Number.parseInt(String(fd.get("num") ?? ""), 10);
  if (!byNum(num)) redirect("/dashboard/choose");
  // a credit can only unlock a course that is ready (published, with lessons)
  if (!(await getReadyNums()).includes(num)) redirect("/dashboard/choose?error=not_ready");
  const r = await claimCredit(user.id, num);
  revalidatePath("/dashboard");
  redirect(r.ok ? `/dashboard?picked=${num}` : `/dashboard/choose?error=${r.reason}`);
}
