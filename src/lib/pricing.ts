import { COURSES } from "@/data/courses";
/**
 * Pricing v2 (Dec 2026): four plans, every price FINAL and inclusive of 18% GST.
 * GST is never added on top; the invoice reverse-calculates it from the price.
 *
 * The amounts charged come from the Plan rows in the database (server side).
 * This file is the display copy of the same numbers for the public pages.
 */
export type TierId = "single" | "career_path" | "pick_10" | "all_access";
export type Currency = "INR" | "USD";

export interface TierMoney {
  original: string;
  final: string;
  perCourse: string;
  perMonth: string; // per course, per month
  emiNote: string | null;
}

export interface Tier {
  id: TierId;
  name: { hi: string; en: string };
  isFeatured: boolean;
  badge: string | null;
  requiredCourses: number;
  headlinePerk: { hi: string; en: string };
  perks: { hi: string; en: string }[];
  validity: { hi: string; en: string };
  validityMonths: number;
  discountLabel: string;
  ctaText: { hi: string; en: string };
  href: string; // where "choose" goes
  inr: TierMoney;
  usd: TierMoney;
}

const P = {
  cert: { hi: "Certificate", en: "Certificate" },
  guide: { hi: "Expert se career guidance", en: "Career guidance by expert" },
  jobs: { hi: "Job insights", en: "Job insights" },
  ref: { hi: "Company referral (eligible students)", en: "Company referral (eligible students)" },
};

export const TIERS: Tier[] = [
  {
    id: "single", name: { hi: "Single course", en: "Single course" }, isFeatured: false, badge: null, requiredCourses: 1,
    headlinePerk: { hi: "1 course", en: "1 course" }, perks: [P.cert],
    validity: { hi: "6 mahine", en: "6 Months" }, validityMonths: 6, discountLabel: "53% OFF",
    ctaText: { hi: "Enroll karo", en: "Enroll" }, href: "/courses",
    inr: { original: "₹1,499", final: "₹699", perCourse: "₹699", perMonth: "₹116.50/mo", emiNote: null },
    usd: { original: "$19", final: "$8.99", perCourse: "$8.99", perMonth: "$1.50/mo", emiNote: null },
  },
  {
    id: "career_path", name: { hi: "Career Course", en: "Career Course" }, isFeatured: true, badge: "Best value", requiredCourses: 4,
    headlinePerk: { hi: "4 courses tak", en: "Up to 4 courses" }, perks: [P.cert, P.guide],
    validity: { hi: "1 saal", en: "1 Year" }, validityMonths: 12, discountLabel: "60% OFF",
    ctaText: { hi: "Plan chuno", en: "Choose Plan" }, href: "/career-courses",
    inr: { original: "₹5,996", final: "₹2,396", perCourse: "₹599", perMonth: "₹49.92/mo", emiNote: null },
    usd: { original: "$75", final: "$29.99", perCourse: "$7.50", perMonth: "$0.62/mo", emiNote: null },
  },
  {
    id: "pick_10", name: { hi: "Pick Any 10", en: "Pick Any 10" }, isFeatured: false, badge: null, requiredCourses: 10,
    headlinePerk: { hi: "Koi bhi 10 courses", en: "Any 10 courses" }, perks: [P.cert, P.guide, P.jobs],
    validity: { hi: "1 saal", en: "1 Year" }, validityMonths: 12, discountLabel: "67% OFF",
    ctaText: { hi: "Plan chuno", en: "Choose Plan" }, href: "/checkout?plan=pick_10",
    inr: { original: "₹14,990", final: "₹4,990", perCourse: "₹499", perMonth: "₹41.58/mo", emiNote: null },
    usd: { original: "$179", final: "$59.99", perCourse: "$6.00", perMonth: "$0.50/mo", emiNote: null },
  },
  {
    id: "all_access", name: { hi: "All-Access", en: "All-Access" }, isFeatured: false, badge: null, requiredCourses: COURSES.length,
    headlinePerk: { hi: `Saare ${COURSES.length} courses`, en: `All ${COURSES.length} courses` }, perks: [P.cert, P.guide, P.jobs, P.ref],
    validity: { hi: "2 saal", en: "2 Years" }, validityMonths: 24, discountLabel: "73% OFF",
    ctaText: { hi: "All-Access lo", en: "Get All-Access" }, href: "/checkout?plan=all_access",
    inr: { original: "₹74,950", final: "₹19,950", perCourse: `₹${Math.round(19950 / COURSES.length)}`, perMonth: `₹${(19950 / COURSES.length / 24).toFixed(2)}/mo`, emiNote: "or ₹831/mo EMI" },
    usd: { original: "$899", final: "$239.99", perCourse: `$${(239.99 / COURSES.length).toFixed(2)}`, perMonth: `$${(239.99 / COURSES.length / 24).toFixed(2)}/mo`, emiNote: null },
  },
];

export const tier = (id: TierId) => TIERS.find((t) => t.id === id)!;

/** Single course prices, used on course cards. */
export const SINGLE = tier("single");

export const GST_RATE = 0.18;

export interface GstBreakup {
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Split a GST-inclusive amount: taxable = total / 1.18, GST = total - taxable.
 * Karnataka buyers (same state as our GSTIN) pay CGST 9% + SGST 9%, everyone
 * else IGST 18%. CGST + SGST always add up to the exact GST (no paisa lost to
 * rounding), and taxable + GST always equals the total paid.
 */
export function gstFromInclusive(total: number, buyerState: string): GstBreakup {
  const t = round2(total);
  const taxable = round2(t / (1 + GST_RATE));
  const gst = round2(t - taxable);
  if (buyerState.trim().toLowerCase() === "karnataka") {
    const cgst = round2(gst / 2);
    return { taxable, cgst, sgst: round2(gst - cgst), igst: 0, total: t };
  }
  return { taxable, cgst: 0, sgst: 0, igst: gst, total: t };
}

export const inr = (n: number, decimals = 0) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const usd = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
