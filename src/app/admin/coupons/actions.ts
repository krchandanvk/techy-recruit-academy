"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";
import { COUPON_TYPES, normaliseCode } from "@/lib/coupons";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export async function createCoupon(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const code = normaliseCode(s(fd, "code"));
  const type = s(fd, "type");
  const value = Number.parseInt(s(fd, "value"), 10);
  if (!code || !(type in COUPON_TYPES) || !Number.isFinite(value) || value <= 0) redirect("/admin/coupons?error=fields");
  if (type === "percent_mrp" && value > 100) redirect("/admin/coupons?error=fields");
  if ((await prisma.coupon.findUnique({ where: { code } })) || (await prisma.affiliate.findUnique({ where: { code } }))) redirect("/admin/coupons?error=exists");

  const maxUses = Number.parseInt(s(fd, "maxUses"), 10);
  const perUser = Number.parseInt(s(fd, "perUserLimit"), 10);
  const till = s(fd, "validTill");
  await prisma.coupon.create({
    data: {
      code, type, value,
      appliesTo: s(fd, "appliesTo") || "all",
      maxUses: Number.isFinite(maxUses) && maxUses > 0 ? maxUses : null,
      perUserLimit: Number.isFinite(perUser) && perUser >= 0 ? perUser : 1,
      validTill: till ? new Date(`${till}T23:59:59+05:30`) : null,
    },
  });
  await prisma.auditLog.create({ data: { adminId: admin.id, action: "coupon.create", details: { code, type, value }, reason: `Created coupon ${code}` } });
  revalidatePath("/admin/coupons");
  redirect("/admin/coupons?saved=1");
}

export async function toggleCoupon(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "id");
  const c = await prisma.coupon.update({ where: { id }, data: { active: s(fd, "active") === "true" } });
  await prisma.auditLog.create({ data: { adminId: admin.id, action: "coupon.toggle", details: { code: c.code, active: c.active }, reason: `${c.active ? "Enabled" : "Disabled"} ${c.code}` } });
  revalidatePath("/admin/coupons");
}
