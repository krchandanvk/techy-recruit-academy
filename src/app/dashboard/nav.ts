import type { NavItem } from "@/components/AppShell";

export const STUDENT_NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "home" },
  { href: "/courses", label: "Browse courses", icon: "search" },
  { href: "/dashboard/certificates", label: "Certificates", icon: "award", soon: true },
  { href: "/dashboard/profile", label: "Profile", icon: "user" },
];
