"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { AFFILIATE, AFFILIATE_TYPES } from "@/lib/affiliates";
import { emailAffiliateApplied, emailAffiliateNewApplication } from "@/lib/email";

const s = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const UPI_RE = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/;

export async function applyAffiliate(fd: FormData) {
  const user = await requireUser("/dashboard/affiliate");
  const existing = await prisma.affiliate.findUnique({ where: { userId: user.id } });
  if (existing && existing.status !== "REJECTED") redirect("/dashboard/affiliate");

  const name = s(fd, "name", 80) || user.name;
  const mobile = s(fd, "mobile", 15).replace(/[^\d+]/g, "");
  const type = s(fd, "type", 20);
  const promoteVia = s(fd, "promoteVia", 600);
  const profileUrl = s(fd, "profileUrl", 300);
  const audience = s(fd, "audience", 100);
  if (mobile.replace(/\D/g, "").length < 10 || !(type in AFFILIATE_TYPES) || promoteVia.length < 10 || fd.get("agree") !== "on") {
    redirect("/dashboard/affiliate?error=fields");
  }
  if (profileUrl && !/^https?:\/\//i.test(profileUrl)) redirect("/dashboard/affiliate?error=url");

  const data = {
    name, email: user.email, contact: mobile, type, promoteVia, profileUrl: profileUrl || null, audience: audience || null,
    status: "PENDING" as const, active: false, reviewNote: null,
    commissionType: "percent", commissionValue: AFFILIATE.rate, cookieDays: AFFILIATE.cookieDays,
  };
  if (existing) await prisma.affiliate.update({ where: { id: existing.id }, data });
  else await prisma.affiliate.create({ data: { ...data, userId: user.id } });
  if (!user.mobile) await prisma.user.update({ where: { id: user.id }, data: { mobile } });
  await Promise.all([
    emailAffiliateApplied({ to: user.email, name: name.split(" ")[0] }),
    emailAffiliateNewApplication({ name, email: user.email, type: AFFILIATE_TYPES[type as keyof typeof AFFILIATE_TYPES].en, promoteVia }),
  ]);
  revalidatePath("/dashboard/affiliate");
  redirect("/dashboard/affiliate?applied=1");
}

export async function savePayout(fd: FormData) {
  const user = await requireUser("/dashboard/affiliate");
  const upi = s(fd, "upiId", 120);
  if (upi && !UPI_RE.test(upi)) redirect("/dashboard/affiliate?error=upi");
  await prisma.affiliate.update({ where: { userId: user.id }, data: { upiId: upi || null } });
  revalidatePath("/dashboard/affiliate");
  redirect("/dashboard/affiliate?saved=1");
}
