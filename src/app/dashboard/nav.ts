import type { NavItem } from "@/components/AppShell";

export const STUDENT_NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "home" },
  { href: "/dashboard/choose", label: "Courses chuno", icon: "book" },
  { href: "/dashboard/revision", label: "Revision cards", icon: "repeat" },
  { href: "/courses", label: "Browse courses", icon: "search" },
  { href: "/dashboard/affiliate", label: "Refer & earn", icon: "link" },
  { href: "/dashboard/career", label: "Career Kit", icon: "briefcase" },
  { href: "/dashboard/certificates", label: "Certificates", icon: "award" },
  { href: "/dashboard/profile", label: "Profile", icon: "user" },
];
