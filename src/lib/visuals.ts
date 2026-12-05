/**
 * Visual blocks inside lesson markdown. A fenced code block whose language is
 * mindmap, flowchart, comic or callout holds JSON; the site draws it. Each
 * lesson body is one language, so the text inside is in that body's language
 * and the existing Hinglish/English switch applies to visuals automatically.
 *
 *   ```mindmap
 *   { "center": "Profile", "branches": [{ "label": "Photo", "children": ["Saaf chehra"] }] }
 *   ```
 *
 * Output is plain HTML/inline SVG (no image files, nothing to download).
 */
import { characterSvg, CHARACTERS, MOODS, type CharacterId, type Mood } from "@/lib/characters";

export const VISUAL_KINDS = ["mindmap", "flowchart", "comic", "callout"] as const;
export type VisualKind = (typeof VISUAL_KINDS)[number];
export const isVisualKind = (k: string | undefined): k is VisualKind => !!k && (VISUAL_KINDS as readonly string[]).includes(k);

export type Mindmap = { center: string; branches: { label: string; children?: string[] }[] };
export type FlowNode = { id: string; label: string; kind?: "start" | "step" | "decision" | "end" };
export type Flowchart = { direction?: "down" | "right"; animate?: boolean; nodes: FlowNode[]; edges: { from: string; to: string; label?: string }[] };
export type Comic = { panels: { character: CharacterId; mood: Mood; say: string }[] };
export type Callout = { kind: "tip" | "example" | "warning" | "remember"; title?: string; body: string };
export type Visual =
  | { kind: "mindmap"; data: Mindmap }
  | { kind: "flowchart"; data: Flowchart }
  | { kind: "comic"; data: Comic }
  | { kind: "callout"; data: Callout };

// ---------- validation ----------

const str = (v: unknown, max = 200) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
const arr = (v: unknown): v is unknown[] => Array.isArray(v);
const obj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Parse and check one visual block. Errors are plain sentences naming the bad field. */
export function parseVisual(kind: VisualKind, src: string): { ok: true; visual: Visual } | { ok: false; errors: string[] } {
  let d: unknown;
  try {
    d = JSON.parse(src);
  } catch (e) {
    return { ok: false, errors: [`${kind}: JSON galat hai (${(e as Error).message})`] };
  }
  const errs: string[] = [];
  const need = (cond: boolean, msg: string) => { if (!cond) errs.push(`${kind}: ${msg}`); };
  if (!obj(d)) return { ok: false, errors: [`${kind}: { ... } object chahiye`] };

  if (kind === "mindmap") {
    need(str(d.center, 60), "center khaali ya 60 akshar se lamba hai");
    need(arr(d.branches) && d.branches.length >= 2 && d.branches.length <= 6, "branches 2 se 6 honi chahiye");
    if (arr(d.branches)) d.branches.forEach((b, i) => {
      if (!obj(b)) return need(false, `branches[${i}] object nahi hai`);
      need(str(b.label, 60), `branches[${i}].label khaali ya 60 akshar se lamba hai`);
      if (b.children !== undefined) {
        need(arr(b.children) && b.children.length <= 4, `branches[${i}].children 4 se zyada nahi`);
        if (arr(b.children)) b.children.forEach((c, j) => need(str(c, 90), `branches[${i}].children[${j}] khaali ya 90 akshar se lamba hai`));
      }
    });
  } else if (kind === "flowchart") {
    need(d.direction === undefined || d.direction === "down" || d.direction === "right", 'direction "down" ya "right" ho');
    need(arr(d.nodes) && d.nodes.length >= 2 && d.nodes.length <= 12, "nodes 2 se 12 hone chahiye");
    const ids = new Set<string>();
    if (arr(d.nodes)) d.nodes.forEach((n, i) => {
      if (!obj(n)) return need(false, `nodes[${i}] object nahi hai`);
      need(str(n.id, 30), `nodes[${i}].id khaali hai`);
      if (typeof n.id === "string") { need(!ids.has(n.id), `nodes[${i}].id "${n.id}" do baar hai`); ids.add(n.id); }
      need(str(n.label, 90), `nodes[${i}].label khaali ya 90 akshar se lamba hai`);
      need(n.kind === undefined || ["start", "step", "decision", "end"].includes(String(n.kind)), `nodes[${i}].kind start/step/decision/end mein se ho`);
    });
    need(arr(d.edges), "edges list chahiye");
    if (arr(d.edges)) d.edges.forEach((e, i) => {
      if (!obj(e)) return need(false, `edges[${i}] object nahi hai`);
      need(typeof e.from === "string" && ids.has(e.from), `edges[${i}].from "${String(e.from)}" naam ka node nahi hai`);
      need(typeof e.to === "string" && ids.has(e.to), `edges[${i}].to "${String(e.to)}" naam ka node nahi hai`);
      need(e.label === undefined || str(e.label, 30), `edges[${i}].label 30 akshar tak`);
    });
  } else if (kind === "comic") {
    need(arr(d.panels) && d.panels.length >= 1 && d.panels.length <= 4, "panels 1 se 4 hone chahiye");
    if (arr(d.panels)) d.panels.forEach((p, i) => {
      if (!obj(p)) return need(false, `panels[${i}] object nahi hai`);
      need((CHARACTERS as readonly string[]).includes(String(p.character)), `panels[${i}].character ${CHARACTERS.join("/")} mein se ho`);
      need((MOODS as readonly string[]).includes(String(p.mood)), `panels[${i}].mood ${MOODS.join("/")} mein se ho`);
      need(str(p.say, 220), `panels[${i}].say khaali ya 220 akshar se lamba hai`);
    });
  } else {
    need(["tip", "example", "warning", "remember"].includes(String(d.kind)), "kind tip/example/warning/remember mein se ho");
    need(d.title === undefined || str(d.title, 60), "title 60 akshar tak");
    need(str(d.body, 600), "body khaali ya 600 akshar se lamba hai");
  }
  return errs.length ? { ok: false, errors: errs } : { ok: true, visual: { kind, data: d } as Visual };
}

/** Every visual block in a markdown body, checked. Used by import and admin save. */
export function checkVisuals(md: string | null | undefined): string[] {
  if (!md) return [];
  const errors: string[] = [];
  const re = /^```(\w+)[^\n]*\n([\s\S]*?)^```\s*$/gm;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(md))) {
    if (!isVisualKind(m[1])) continue;
    n++;
    const r = parseVisual(m[1], m[2]);
    if (!r.ok) errors.push(...r.errors.map((e) => `visual #${n} ${e}`));
  }
  return errors;
}

// ---------- layout helpers ----------

/** Node ids grouped by depth from the nodes nothing points to. Cycles: leftovers go last. */
export function flowLevels(nodes: FlowNode[], edges: Flowchart["edges"]): string[][] {
  const incoming = new Map(nodes.map((n) => [n.id, 0]));
  edges.forEach((e) => incoming.set(e.to, (incoming.get(e.to) ?? 0) + 1));
  const depth = new Map<string, number>();
  const roots = nodes.filter((n) => !incoming.get(n.id)).map((n) => n.id);
  const queue = roots.map((id) => [id, 0] as [string, number]);
  while (queue.length) {
    const [id, d] = queue.shift()!;
    if (depth.has(id) && depth.get(id)! >= d) continue;
    if (d > nodes.length) continue; // cycle guard
    depth.set(id, d);
    edges.filter((e) => e.from === id).forEach((e) => queue.push([e.to, d + 1]));
  }
  const levels: string[][] = [];
  nodes.forEach((n) => { const d = depth.get(n.id); if (d !== undefined) (levels[d] ??= []).push(n.id); });
  const placed = new Set(levels.flat());
  const rest = nodes.filter((n) => !placed.has(n.id)).map((n) => n.id);
  return [...levels.filter(Boolean), ...(rest.length ? [rest] : [])];
}

// ---------- rendering (HTML strings, everything escaped) ----------

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Escaped text with **bold** allowed. */
const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

const BRANCH_COLORS = ["#F07467", "#0369A1", "#15803D", "#B45309", "#6D28D9", "#BE185D"];
const BRANCH_TINTS = ["#FDEDEA", "#E0F2FE", "#DCFCE7", "#FEF3C7", "#EDE9FE", "#FCE7F3"];

function wrapSvgText(text: string, max: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

function renderMindmap(d: Mindmap): string {
  // Wide containers: radial SVG. Narrow (phones): a vertical tree with the same content.
  const W = 580, H = 440, cx = W / 2, cy = H / 2, rx = 190, ry = 150, boxW = 172;
  const n = d.branches.length;
  let svg = `<svg viewBox="0 0 ${W} ${H}" class="vx-mind-svg" role="img" aria-label="${esc(d.center)}">`;
  const nodes: string[] = [];
  d.branches.forEach((b, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const c = BRANCH_COLORS[i % 6];
    svg += `<path d="M${cx},${cy} Q${(cx + x) / 2},${cy} ${x},${y}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" class="vx-step" style="--i:${i}"/>`;
    const lines = wrapSvgText(b.label, 16);
    const kids = (b.children ?? []).slice(0, 4).map((k) => wrapSvgText(k, 21).slice(0, 2));
    const kidLines = kids.reduce((m, k) => m + k.length, 0);
    const boxH = 16 + lines.length * 20 + (kids.length ? 4 + kidLines * 16 : 0);
    const bx = Math.max(4, Math.min(W - boxW - 4, x - boxW / 2)), by = Math.max(4, Math.min(H - boxH - 4, y - boxH / 2));
    let t = `<g class="vx-step" style="--i:${i}"><rect x="${bx}" y="${by}" width="${boxW}" height="${boxH}" rx="14" fill="${BRANCH_TINTS[i % 6]}" stroke="${c}" stroke-width="2.5"/>`;
    lines.forEach((l, k) => { t += `<text x="${bx + boxW / 2}" y="${by + 25 + k * 20}" text-anchor="middle" font-weight="700" font-size="17" fill="#1E2148">${esc(l)}</text>`; });
    let ky = by + 25 + lines.length * 20;
    kids.forEach((k) => k.forEach((l, j) => { t += `<text x="${bx + 10}" y="${ky}" font-size="13.5" fill="#3F4366">${j === 0 ? "• " : "\u00a0\u00a0"}${esc(l)}</text>`; ky += 16; }));
    nodes.push(t + "</g>");
  });
  const cl = wrapSvgText(d.center, 13);
  svg += nodes.join("");
  svg += `<g><ellipse cx="${cx}" cy="${cy}" rx="82" ry="${28 + cl.length * 10}" fill="#1E2148"/>`;
  cl.forEach((l, k) => { svg += `<text x="${cx}" y="${cy + 6 - ((cl.length - 1) * 20) / 2 + k * 20}" text-anchor="middle" font-weight="700" font-size="18" fill="#fff">${esc(l)}</text>`; });
  svg += `</g></svg>`;

  const tree = `<div class="vx-mind-tree"><p class="vx-mind-center">${inline(d.center)}</p><ul>${d.branches
    .map((b, i) => `<li class="vx-step" style="--i:${i};--c:${BRANCH_COLORS[i % 6]};--t:${BRANCH_TINTS[i % 6]}"><span>${inline(b.label)}</span>${b.children?.length ? `<ul>${b.children.map((c) => `<li>${inline(c)}</li>`).join("")}</ul>` : ""}</li>`)
    .join("")}</ul></div>`;
  return `<figure class="vx vx-mind" data-fx>${svg}${tree}</figure>`;
}

function renderFlowchart(d: Flowchart): string {
  const byId = new Map(d.nodes.map((n) => [n.id, n]));
  const levels = flowLevels(d.nodes, d.edges);
  const order = levels.flat();
  const into = (id: string) => d.edges.filter((e) => e.to === id && e.label);
  const dir = d.direction === "right" ? "vx-right" : "vx-down";
  const rows = levels
    .map((lvl, li) => {
      const boxes = lvl
        .map((id) => {
          const n = byId.get(id)!;
          const tags = into(id).map((e) => `<span class="vx-edge">${esc(e.label!)}</span>`).join("");
          return `<div class="vx-node vx-${n.kind ?? "step"} vx-step" style="--i:${order.indexOf(id)}">${tags}<span>${inline(n.label)}</span></div>`;
        })
        .join("");
      const arrow = li < levels.length - 1 ? `<div class="vx-arrow vx-step" aria-hidden="true" style="--i:${order.indexOf(lvl[0])}"></div>` : "";
      return `<div class="vx-level${lvl.length > 1 ? " vx-multi" : ""}">${boxes}</div>${arrow}`;
    })
    .join("");
  const replay = d.animate ? `<button type="button" class="vx-replay" data-replay>↻ Replay</button>` : "";
  return `<figure class="vx vx-flow ${dir}${d.animate ? " vx-has-replay" : ""}" ${d.animate ? 'data-fx="anim"' : "data-fx"}>${replay}<div class="vx-flow-inner">${rows}</div></figure>`;
}

function renderComic(d: Comic): string {
  const panels = d.panels
    .map(
      (p, i) =>
        `<div class="vx-panel vx-step" style="--i:${i}"><div class="vx-bubble">${inline(p.say)}</div><div class="vx-char">${characterSvg(p.character, p.mood)}<span>${esc(p.character[0].toUpperCase() + p.character.slice(1))}</span></div></div>`,
    )
    .join("");
  return `<div class="vx vx-comic-wrap"><figure class="vx-comic vx-n${d.panels.length}" data-fx>${panels}</figure></div>`;
}

const CALLOUT = {
  tip: { icon: "💡", hi: "Tip" },
  example: { icon: "📌", hi: "Example" },
  warning: { icon: "⚠️", hi: "Dhyaan do" },
  remember: { icon: "🧠", hi: "Yaad rakho" },
};

function renderCallout(d: Callout): string {
  const c = CALLOUT[d.kind];
  const paras = d.body.split(/\n{2,}/).map((p) => `<p>${inline(p).replace(/\n/g, "<br/>")}</p>`).join("");
  return `<aside class="vx vx-callout vx-${d.kind}"><p class="vx-callout-title"><span aria-hidden="true">${c.icon}</span> ${esc(d.title ?? c.hi)}</p>${paras}</aside>`;
}

/** HTML for one fenced visual block; an invalid block shows a small error box. */
export function renderVisual(kind: VisualKind, src: string): string {
  const r = parseVisual(kind, src);
  if (!r.ok) return `<div class="vx-error" role="alert"><strong>Visual mein galti:</strong><br/>${r.errors.map(esc).join("<br/>")}</div>`;
  const v = r.visual;
  if (v.kind === "mindmap") return renderMindmap(v.data);
  if (v.kind === "flowchart") return renderFlowchart(v.data);
  if (v.kind === "comic") return renderComic(v.data);
  return renderCallout(v.data);
}
