import type { Prisma } from "@prisma/client";

/**
 * Affiliate program rules. Commission = RATE% of what the referred buyer paid,
 * excluding GST (the order's taxable value), on every successful (paid) order.
 */
export const AFFILIATE = {
  rate: 10, // commission percentage of paid taxable value (excluding GST)
  buyerDiscountPct: 10, // buyer discount when a valid affiliate code is applied
  cookieDays: 30,
  minPayout: 500, // ₹, paid once the approved balance crosses this
  holdDays: 7, // a commission becomes payable this many days after the payment
} as const;

export const AFFILIATE_TYPES = {
  student: { hi: "Student", en: "Student" },
  working: { hi: "Working professional", en: "Working professional" },
  creator: { hi: "Content creator / influencer", en: "Content creator / influencer" },
  coach: { hi: "Teacher / coach / institute", en: "Teacher / coach / institute" },
  other: { hi: "Other", en: "Other" },
} as const;

export const affiliateBuyerDiscountOn = (price: number) => Math.round((price * AFFILIATE.buyerDiscountPct) / 100);

export const round2 = (n: number) => Math.round(n * 100) / 100;
export const commissionOn = (taxable: number, rate: number = AFFILIATE.rate) => round2((taxable * rate) / 100);

/** A readable referral code from a name, e.g. "Priya Verma" -> "PRIYA4821". */
export function suggestCode(name: string) {
  const base = name.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 8) || "TRA";
  return `${base}${Math.floor(1000 + Math.random() * 9000)}`;
}

/**
 * Record the commission for a paid order, inside the fulfilment transaction.
 * No commission when the code is not an approved affiliate, or when the
 * affiliate bought with their own code. One commission per order.
 */
export async function recordCommission(
  tx: Prisma.TransactionClient,
  order: { id: string; userId: string; affiliateCode: string | null; taxable: number },
) {
  if (!order.affiliateCode) return;
  const a = await tx.affiliate.findUnique({ where: { code: order.affiliateCode } });
  if (!a || a.status !== "APPROVED" || !a.active || a.userId === order.userId) return;
  const amount = a.commissionType === "flat" ? a.commissionValue : commissionOn(order.taxable, a.commissionValue);
  if (amount <= 0) return;
  await tx.commission.upsert({
    where: { orderId: order.id },
    update: {},
    create: { affiliateId: a.id, orderId: order.id, base: order.taxable, rate: a.commissionValue, amount },
  });
}
