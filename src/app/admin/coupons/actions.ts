"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";
import { COUPON_TYPES, normaliseCode } from "@/lib/coupons";
import { COURSES, CAREER_PATHS } from "@/data/courses";

const s = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);

export async function createCoupon(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const code = normaliseCode(s(fd, "code"));
  const type = s(fd, "type");
  const value = Number.parseInt(s(fd, "value"), 10);
  if (!code || !Object.prototype.hasOwnProperty.call(COUPON_TYPES, type) || !Number.isFinite(value) || value <= 0) redirect("/admin/coupons?error=fields");
  if ((type === "percent_mrp" && value > 100) || (type === "extra_month" && value > 12)) redirect("/admin/coupons?error=fields");
  if ((await prisma.coupon.findUnique({ where: { code } })) || (await prisma.affiliate.findUnique({ where: { code } }))) redirect("/admin/coupons?error=exists");

  const maxUses = Number.parseInt(s(fd, "maxUses"), 10);
  const perUser = Number.parseInt(s(fd, "perUserLimit"), 10);
  const till = s(fd, "validTill");
  const from = s(fd, "validFrom");
  const tillDate = till ? new Date(till + "T23:59:59+05:30") : null;
  const fromDate = from ? new Date(from + "T00:00:00+05:30") : null;
  if ((tillDate && Number.isNaN(tillDate.getTime())) || (fromDate && Number.isNaN(fromDate.getTime())) || (tillDate && fromDate && tillDate < fromDate)) redirect("/admin/coupons?error=targeting");
  const plansRaw = s(fd, "appliesTo") || "all";
  if (!["all", "SINGLE", "PATH", "PICK_N", "ALL_ACCESS"].includes(plansRaw)) redirect("/admin/coupons?error=targeting");
  const emails = s(fd, "emails", 2000).split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const eligibility = s(fd, "eligibility") || "all";
  const minCart = Math.max(0, Number.parseInt(s(fd, "minCart"), 10) || 0);
  const courses = s(fd, "courseSlugs", 2000).split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const paths = s(fd, "pathSlugs", 2000).split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const slugOk = (x: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);
  if (!["all", "new", "existing"].includes(eligibility) || emails.some((x) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)) || courses.some((x) => !slugOk(x) || !COURSES.some((course) => course.slug === x)) || paths.some((x) => !slugOk(x) || !CAREER_PATHS.some((path) => path.slug === x))) redirect("/admin/coupons?error=targeting");
  const rules = { plans: plansRaw === "all" ? [] : [plansRaw], courses, paths, validFrom: fromDate ? fromDate.toISOString() : null, eligibility, emails, minCart };
  await prisma.coupon.create({
    data: {
      code, type, value,
      appliesTo: JSON.stringify(rules),
      maxUses: Number.isFinite(maxUses) && maxUses > 0 ? maxUses : null,
      perUserLimit: Number.isFinite(perUser) && perUser >= 0 ? perUser : 1,
      validTill: tillDate,
    },
  });
  await prisma.auditLog.create({ data: { adminId: admin.id, action: "coupon.create", details: { code, type, value, rules }, reason: `Created coupon ${code}` } });
  revalidatePath("/admin/coupons");
  redirect("/admin/coupons?saved=1");
}

export async function toggleCoupon(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "id");
  const existing = await prisma.coupon.findUniqueOrThrow({ where: { id } });
  let existingRules: { revoked?: boolean } = {};
  try { existingRules = existing.appliesTo.startsWith("{") ? JSON.parse(existing.appliesTo) as { revoked?: boolean } : {}; } catch { /* legacy plan selector */ }
  if (existingRules.revoked && s(fd, "active") === "true") redirect("/admin/coupons?error=revoked");
  const c = await prisma.coupon.update({ where: { id }, data: { active: s(fd, "active") === "true" } });
  await prisma.auditLog.create({ data: { adminId: admin.id, action: "coupon.toggle", details: { code: c.code, active: c.active }, reason: `${c.active ? "Enabled" : "Disabled"} ${c.code}` } });
  revalidatePath("/admin/coupons");
}


export async function revokeCoupon(fd: FormData) {
  const admin = await requireRole(MANAGER_ROLES);
  const id = s(fd, "id");
  const coupon = await prisma.coupon.findUniqueOrThrow({ where: { id } });
  let rules: Record<string, unknown> = {};
  try { rules = coupon.appliesTo.startsWith("{") ? JSON.parse(coupon.appliesTo) as Record<string, unknown> : { plans: coupon.appliesTo === "all" ? [] : coupon.appliesTo.split(",").map((x) => x.trim()) }; } catch { rules = {}; }
  if (rules.revoked !== true) {
    await prisma.coupon.update({ where: { id }, data: { active: false, appliesTo: JSON.stringify({ ...rules, revoked: true }) } });
    await prisma.auditLog.create({ data: { adminId: admin.id, action: "coupon.revoke", details: { code: coupon.code }, reason: `Permanently revoked coupon ${coupon.code}` } });
  }
  revalidatePath("/admin/coupons");
}
