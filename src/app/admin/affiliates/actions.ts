"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";
import { normaliseCode } from "@/lib/coupons";
import { AFFILIATE } from "@/lib/affiliates";
import { emailAffiliateApproved, emailAffiliateRejected } from "@/lib/email";

const s = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const log = (adminId: string, action: string, details: object, reason: string) =>
  prisma.auditLog.create({ data: { adminId, action, details, reason } });

export async function reviewAffiliate(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "id");
  const decision = s(fd, "decision");
  const note = s(fd, "note", 300) || null;
  const requestedRate = Number.parseInt(s(fd, "commissionValue"), 10);
  const commissionValue = Number.isInteger(requestedRate) && requestedRate >= 1 && requestedRate <= 100 ? requestedRate : AFFILIATE.rate;
  const a = await prisma.affiliate.findUniqueOrThrow({ where: { id } });

  if (decision === "approve") {
    const code = normaliseCode(s(fd, "code", 30));
    if (code.length < 4) redirect("/admin/affiliates?error=code");
    const clash = (await prisma.affiliate.findFirst({ where: { code, NOT: { id } } })) || (await prisma.coupon.findUnique({ where: { code } }));
    if (clash) redirect("/admin/affiliates?error=exists");
    await prisma.affiliate.update({
      where: { id },
      data: { code, status: "APPROVED", active: true, approvedAt: a.approvedAt ?? new Date(), reviewNote: note, commissionType: "percent", commissionValue },
    });
    await log(admin.id, "affiliate.approve", { id, code }, `Approved affiliate ${a.name} (${code})`);
    if (a.email && a.status !== "APPROVED") await emailAffiliateApproved({ to: a.email, name: a.name.split(" ")[0], code, rate: a.commissionValue || AFFILIATE.rate });
  } else if (decision === "reject") {
    await prisma.affiliate.update({ where: { id }, data: { status: "REJECTED", active: false, reviewNote: note } });
    await log(admin.id, "affiliate.reject", { id }, `Rejected affiliate ${a.name}`);
    if (a.email) await emailAffiliateRejected({ to: a.email, name: a.name.split(" ")[0], note });
  } else if (decision === "suspend") {
    await prisma.affiliate.update({ where: { id }, data: { status: "SUSPENDED", active: false, reviewNote: note } });
    await log(admin.id, "affiliate.suspend", { id }, `Suspended affiliate ${a.name}`);
  } else if (decision === "reactivate" && a.code) {
    await prisma.affiliate.update({ where: { id }, data: { status: "APPROVED", active: true } });
    await log(admin.id, "affiliate.reactivate", { id }, `Reactivated affiliate ${a.name}`);
  }
  revalidatePath("/admin/affiliates");
  redirect("/admin/affiliates?saved=1");
}

/** Mark every payable commission (past the hold period) of one affiliate as paid. */
export async function payAffiliate(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "id");
  const ref = s(fd, "payoutRef", 100);
  if (!ref) redirect("/admin/affiliates?error=ref");
  const cutoff = new Date(Date.now() - AFFILIATE.holdDays * 86400000);
  const payableWhere = { affiliateId: id, OR: [{ status: "APPROVED" as const }, { status: "PENDING" as const, createdAt: { lte: cutoff } }] };
  const balance = await prisma.commission.aggregate({ where: payableWhere, _sum: { amount: true } });
  if ((balance._sum.amount ?? 0) < AFFILIATE.minPayout) redirect("/admin/affiliates?error=minimum");
  const res = await prisma.commission.updateMany({
    where: payableWhere,
    data: { status: "PAID", paidAt: new Date(), payoutRef: ref },
  });
  await log(admin.id, "affiliate.payout", { id, ref, count: res.count }, `Paid ${res.count} commissions (ref ${ref})`);
  revalidatePath("/admin/affiliates");
  redirect("/admin/affiliates?paid=" + res.count);
}

export async function voidCommission(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "id");
  const c = await prisma.commission.update({ where: { id }, data: { status: "VOID" } });
  await log(admin.id, "commission.void", { id, orderId: c.orderId }, `Cancelled commission on order ${c.orderId}`);
  revalidatePath("/admin/affiliates");
}


/** Admin-controlled percentage commission for an existing affiliate. */
export async function updateAffiliateCommission(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "id");
  const requestedRate = Number.parseInt(s(fd, "commissionValue"), 10);
  if (!Number.isInteger(requestedRate) || requestedRate < 1 || requestedRate > 100) redirect("/admin/affiliates?error=rate");
  const affiliate = await prisma.affiliate.update({
    where: { id },
    data: { commissionType: "percent", commissionValue: requestedRate },
  });
  await log(admin.id, "affiliate.commission.update", { id, rate: requestedRate }, `Set ${affiliate.name} commission to ${requestedRate}%`);
  revalidatePath("/admin/affiliates");
  redirect("/admin/affiliates?saved=1");
}
