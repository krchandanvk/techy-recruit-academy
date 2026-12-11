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
  const from = s(fd, "validFrom");
  const plansRaw = s(fd, "appliesTo") || "all";
  const emails = s(fd, "emails", 2000).split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const eligibility = s(fd, "eligibility") || "all";
  const minCart = Math.max(0, Number.parseInt(s(fd, "minCart"), 10) || 0);
  if (!["all", "new", "existing"].includes(eligibility) || emails.some((x) => !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(x))) redirect("/admin/coupons?error=targeting");
  const rules = { plans: plansRaw === "all" ? [] : [plansRaw], validFrom: from ? new Date(from + "T00:00:00+05:30").toISOString() : null, eligibility, emails, minCart };
  await prisma.coupon.create({
    data: {
      code, type, value,
      appliesTo: JSON.stringify(rules),
      maxUses: Number.isFinite(maxUses) && maxUses > 0 ? maxUses : null,
      perUserLimit: Number.isFinite(perUser) && perUser >= 0 ? perUser : 1,
      validTill: till ? new Date(`${till}T23:59:59+05:30`) : null,
    },
  });
  await prisma.auditLog.create({ data: { adminId: admin.id, action: "coupon.create", details: { code, type, value, rules }, reason: `Created coupon ${code}` } });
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
