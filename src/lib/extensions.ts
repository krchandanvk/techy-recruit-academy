/**
 * Optional Learning Access Extension (final pricing update, Dec 2026).
 *
 * These prices are FINAL, approved by the business and GST-inclusive like every
 * v2 price (18% GST already inside; nothing is added on top). Do not change
 * them here without a written pricing decision. Base plan prices are separate
 * and untouched (Plan rows in the database).
 *
 * The server always recomputes the charge from this table; the browser only
 * sends which duration was chosen.
 */
export const EXTENSION_DURATIONS = [6, 12, 24] as const;
export type ExtensionMonths = (typeof EXTENSION_DURATIONS)[number];

/** Plan code -> months -> ₹ (GST-inclusive), per unit of the plan. */
export const EXTENSION_PRICES: Record<string, Record<ExtensionMonths, number>> = {
  single: { 6: 398, 12: 897, 24: 1996 },
  career_path: { 6: 498, 12: 1497, 24: 3596 },
  pick_10: { 6: 998, 12: 2697, 24: 6396 },
  all_access: { 6: 1998, 12: 5097, 24: 11196 },
};

export function isExtensionMonths(v: unknown): v is ExtensionMonths {
  return typeof v === "number" && (EXTENSION_DURATIONS as readonly number[]).includes(v);
}

export function extensionAvailable(planCode: string) {
  return planCode in EXTENSION_PRICES;
}

/**
 * Price of an extension. `qty` is the number of plan units (several single
 * courses in one order: the per-course price applies to each course).
 * Returns null when the plan or duration has no extension.
 */
export function extensionPrice(planCode: string, months: number, qty = 1): number | null {
  const row = EXTENSION_PRICES[planCode];
  if (!row || !isExtensionMonths(months) || !Number.isInteger(qty) || qty < 1) return null;
  return row[months] * qty;
}

/** All three options for a plan, for the checkout and dashboard cards. */
export function extensionOptions(planCode: string, qty = 1) {
  if (!extensionAvailable(planCode)) return [];
  return EXTENSION_DURATIONS.map((months) => ({ months, price: extensionPrice(planCode, months, qty)! }));
}

/** Calendar months, clamped to the last day (31 Jan + 1 month -> 28/29 Feb). Same rule as access grants. */
export function addMonthsSafe(date: Date, months: number) {
  const d = new Date(date);
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() < day) d.setDate(0);
  return d;
}

/** New expiry when extending: counted from the current expiry, or from now if access already ended. */
export function extendedExpiry(currentExpiry: Date | null, months: number, now = new Date()) {
  const from = currentExpiry && currentExpiry > now ? currentExpiry : now;
  return addMonthsSafe(from, months);
}

export const extensionLabel = (m: number) =>
  m === 6 ? { hi: "6 mahine", en: "6 months" } : m === 12 ? { hi: "1 saal", en: "1 year" } : { hi: "2 saal", en: "2 years" };
