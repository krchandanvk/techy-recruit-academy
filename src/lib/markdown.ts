import "server-only";
import { Marked, type Tokens } from "marked";
import { isVisualKind, renderVisual } from "@/lib/visuals";

/**
 * Lesson content is markdown written by staff. Raw HTML is dropped (no
 * scripts or iframes can sneak into a lesson), links open in a new tab, and
 * every "## heading" gets an anchor so the player can build the SAMJHO rail.
 *
 * A heading that starts with a SAMJHO letter is tagged with that step:
 *   "## S – Story: 5,000 candidates ki list"  -> step S
 *   "## J: Khud check karo"                   -> step J
 */
export const STEPS = {
  S: { hi: "Story & Kyun", en: "Story & why" },
  A: { hi: "Analogy", en: "Analogy" },
  M: { hi: "Mini chunks", en: "Mini chunks" },
  J: { hi: "Jaanch", en: "Check" },
  H: { hi: "Haath se karo", en: "Hands-on" },
  O: { hi: "Revision", en: "Revision" },
} as const;
export type Step = keyof typeof STEPS;

export type Section = { id: string; title: string; step: Step | null };

const STEP_RE = /^([SAMJHO])\s*[-–—:.)]\s*/;

const slug = (t: string, i: number) =>
  `s${i}-${t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}`;

export function renderLesson(md: string | null | undefined): { html: string; sections: Section[] } {
  const sections: Section[] = [];
  if (!md?.trim()) return { html: "", sections };

  const marked = new Marked({ gfm: true, breaks: false });
  marked.use({
    renderer: {
      html: () => "", // no raw HTML in lessons
      // ```mindmap / ```flowchart / ```comic / ```callout blocks are drawn as visuals.
      code({ text, lang }: Tokens.Code) {
        const kind = (lang ?? "").trim().split(/\s+/)[0];
        if (isVisualKind(kind)) return renderVisual(kind, text);
        return false;
      },
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { tokens, depth, text }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${inner}</h${depth}>`;
        const m = text.match(STEP_RE);
        const step = (m?.[1] as Step | undefined) ?? null;
        const title = m ? text.slice(m[0].length) : text;
        const id = slug(title, sections.length);
        sections.push({ id, title, step });
        const badge = step ? `<span class="step-badge" data-step="${step}">${step}</span>` : "";
        const shown = m ? inner.replace(STEP_RE, "") : inner;
        return `<h2 id="${id}" data-step="${step ?? ""}">${badge}${shown}</h2>`;
      },
      link({ href, text }: Tokens.Link) {
        const safe = /^(https?:|mailto:|\/|#)/i.test(href) ? href : "#";
        return `<a href="${safe}" target="_blank" rel="noopener noreferrer">${text}</a>`;
      },
      image({ href, text }: Tokens.Image) {
        const safe = /^https:\/\//i.test(href) ? href : "";
        return safe ? `<img src="${safe}" alt="${text.replace(/"/g, "&quot;")}" loading="lazy" draggable="false" />` : "";
      },
    },
  });
  const html = marked.parse(md, { async: false }) as string;
  return { html, sections };
}

/** Rough reading time for a lesson body, in minutes (Hinglish ~180 wpm). */
export const readingMinutes = (md: string | null | undefined) =>
  Math.max(1, Math.round((md ?? "").split(/\s+/).filter(Boolean).length / 180));
