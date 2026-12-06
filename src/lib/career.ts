import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Career Kit: free guides for every logged-in user (job roles, companies, job search,
 * profiles, interviews). Each guide is content/career/NN-slug.md:
 *
 *   ---
 *   title: Hinglish title
 *   titleEn: English title
 *   group: roles | search | profile | interview
 *   summary: one line (Hinglish)
 *   summaryEn: one line (English)
 *   ---
 *   ===hi===  body (same SAMJHO markdown + visual blocks as lessons)
 *   ===en===  body
 */
export type CareerGuide = {
  slug: string;
  order: number;
  title: string;
  titleEn: string;
  group: "roles" | "search" | "profile" | "interview";
  summary: string;
  summaryEn: string;
  bodyHi: string;
  bodyEn: string;
};

export const CAREER_GROUPS: { id: CareerGuide["group"]; hi: string; en: string }[] = [
  { id: "roles", hi: "Job roles aur companies", en: "Job roles and companies" },
  { id: "search", hi: "Job kaise dhoondhein", en: "Finding jobs" },
  { id: "profile", hi: "Resume, LinkedIn aur Naukri profile", en: "Resume, LinkedIn and Naukri profile" },
  { id: "interview", hi: "Interview ki taiyaari", en: "Interview preparation" },
];

const DIR = path.join(process.cwd(), "content", "career");

function parse(file: string): CareerGuide | null {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return null;
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const body = m[2];
  const hi = body.split("===hi===")[1]?.split("===en===")[0]?.trim() ?? "";
  const en = body.split("===en===")[1]?.trim() ?? "";
  const fm = file.match(/^(\d+)-(.+)\.md$/);
  if (!fm || !meta.title) return null;
  return {
    slug: fm[2], order: Number(fm[1]),
    title: meta.title, titleEn: meta.titleEn || meta.title,
    group: (meta.group as CareerGuide["group"]) || "interview",
    summary: meta.summary || "", summaryEn: meta.summaryEn || meta.summary || "",
    bodyHi: hi, bodyEn: en || hi,
  };
}

export function careerGuides(): CareerGuide[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map(parse)
    .filter((g): g is CareerGuide => !!g).sort((a, b) => a.order - b.order);
}

export function careerGuide(slug: string) {
  return careerGuides().find((g) => g.slug === slug) ?? null;
}
