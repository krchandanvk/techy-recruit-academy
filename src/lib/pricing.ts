export type Duration = "6m" | "12m";

export type PlanType = "single" | "pick3" | "path" | "pick5" | "all";

export interface Plan {
  type: PlanType;
  name: string;
  courses: string;
  credits?: number;
  mrp: number;
  price: Record<Duration, number>;
  highlight?: string;
}

export const DURATIONS: Record<Duration, { label: string; paidMonths: number; bonusMonths: number }> = {
  "6m": { label: "6 months + 1 month FREE", paidMonths: 6, bonusMonths: 1 },
  "12m": { label: "12 months + 3 months FREE", paidMonths: 12, bonusMonths: 3 },
};

export const SINGLE_MRP: Record<Duration, number> = { "6m": 1499, "12m": 2499 };

export const PLANS: Plan[] = [
  { type: "single", name: "Single course", courses: "1 course, Hinglish + English", mrp: 2499, price: { "6m": 699, "12m": 999 } },
  { type: "pick3", name: "Pick Any 3", courses: "3 course credits, apni pasand ke courses chuno", credits: 3, mrp: 7497, price: { "6m": 1299, "12m": 1799 } },
  { type: "path", name: "Career Path", courses: "Ek career path ke 3-4 courses + bonus path certificate", mrp: 9996, price: { "6m": 1499, "12m": 1999 }, highlight: "Best value" },
  { type: "pick5", name: "Pick Any 5", courses: "5 course credits", credits: 5, mrp: 12495, price: { "6m": 1999, "12m": 2499 } },
  { type: "all", name: "All-Access", courses: "Saare 50 courses + naye courses", mrp: 49999, price: { "6m": 2499, "12m": 3999 } },
];

export const GST_RATE = 0.18;

export interface GstBreakup {
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function gstBreakup(taxable: number, buyerState: string): GstBreakup {
  const intraState = buyerState.trim().toLowerCase() === "karnataka";
  if (intraState) {
    const half = round2(taxable * 0.09);
    return { taxable, cgst: half, sgst: half, igst: 0, total: round2(taxable + half * 2) };
  }
  const igst = round2(taxable * GST_RATE);
  return { taxable, cgst: 0, sgst: 0, igst, total: round2(taxable + igst) };
}

export const inr = (n: number, decimals = 0) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const totalMonths = (d: Duration) => DURATIONS[d].paidMonths + DURATIONS[d].bonusMonths;
