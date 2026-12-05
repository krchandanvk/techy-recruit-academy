import type { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";
import { COMPANY } from "@/lib/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = COMPANY.academyUrl;
  const pages = ["", "/courses", "/career-courses", "/pricing", "/verify", "/affiliate", "/legal/terms", "/legal/privacy", "/legal/refund", "/legal/delivery", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...COURSES.map((c) => ({ url: `${base}/courses/${c.slug}` })),
  ];
}
