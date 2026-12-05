import type { CourseStatus } from "@prisma/client";
import type { NavItem } from "@/components/AppShell";

export const ADMIN_NAV: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: "chart" },
  { href: "/admin/courses", label: "Courses", icon: "book" },
  { href: "/admin/students", label: "Students", icon: "users" },
  { href: "/admin/submissions", label: "Projects review", icon: "inbox" },
  { href: "/admin/orders", label: "Orders & payments", icon: "cart" },
  { href: "/admin/coupons", label: "Coupons", icon: "tag" },
  { href: "/admin/affiliates", label: "Affiliates", icon: "link" },
  { href: "/admin/certificates", label: "Certificates", icon: "award" },
  { href: "/admin/reminders", label: "Reminders", icon: "mail" },
  { href: "/admin/settings", label: "Settings", icon: "settings", soon: true },
];

export const SOON: Record<string, { title: string; phase: string; points: string[] }> = {
  orders: {
    title: "Orders & payments",
    phase: "Phase 2",
    points: ["Razorpay orders, payment status aur GST invoice", "Payment ke turant baad auto course access", "Duplicate / failed payment ka refund record"],
  },
  coupons: {
    title: "Coupons",
    phase: "Phase 2",
    points: ["Percent, flat aur extra-month coupons", "Floor price (₹699 / ₹999) se neeche nahi", "Usage limit, per-user limit aur expiry"],
  },
  affiliates: {
    title: "Affiliates",
    phase: "Phase 6",
    points: ["Affiliate codes aur commission", "Affiliate-wise sales analytics", "Payout tracking"],
  },
  certificates: {
    title: "Certificates",
    phase: "Phase 4",
    points: ["Issued certificates ki list aur revoke", "4 certificate designs", "QR verification log"],
  },
  settings: {
    title: "Settings",
    phase: "Phase 7",
    points: ["Company aur GST details", "Email / WhatsApp reminder templates", "Team members aur roles"],
  },
};

export const STATUS_STYLE: Record<CourseStatus, string> = {
  DRAFT: "bg-[#FEF3C7] text-[#92400E]",
  PUBLISHED: "bg-[#DCFCE7] text-[#166534]",
  ARCHIVED: "bg-slate-100 text-ink-3",
};
