"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { chooseReward } from "@/lib/referrals";

/** The inviter picks a reward: 10% off the next purchase, or +1 month on a plan. */
export async function pickReward(fd: FormData) {
  const user = await requireUser("/dashboard/invite");
  const rewardId = String(fd.get("rewardId") ?? "");
  const choice = fd.get("choice") === "extend" ? "extend" : "discount";
  const orderId = String(fd.get("orderId") ?? "") || undefined;
  const err = await chooseReward(user.id, rewardId, choice, orderId);
  revalidatePath("/dashboard/invite");
  redirect(err ? `/dashboard/invite?error=${err}` : `/dashboard/invite?done=${choice}`);
}
