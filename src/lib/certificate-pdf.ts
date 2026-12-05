import fs from "node:fs";
import path from "node:path";
import { PDFDocument, rgb, degrees, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import QRCode from "qrcode";

/**
 * Downloadable certificate (A4 landscape PDF), drawn on the server with pdf-lib.
 * Fonts are bundled in assets/fonts (SIL OFL), so Indian and accented names print correctly.
 * Pure function: give it the data, get PDF bytes back.
 */

export type CertificatePdfData = {
  id: string;
  name: string;
  kind: "course" | "path";
  title: string;
  template: "CLASSIC" | "MODERN" | "MINIMAL" | "GOLD";
  score: number;
  passPercent: number;
  distinction: boolean;
  issuedAt: Date;
  verifyUrl: string;
  revoked: boolean;
  level?: string;
  weeks?: number;
  lessons?: number;
  contentHours?: number;
  skills: string[];
  courses?: { title: string; score: number | null }[];
  org: { brand: string; tagline: string; legalName: string; cin: string; address: string; director: string; site: string };
};

const hex = (h: string) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);

const THEMES: Record<CertificatePdfData["template"], { band: RGB; accent: RGB; soft: RGB; ink: RGB; muted: RGB }> = {
  CLASSIC: { band: hex("#1E2148"), accent: hex("#CC4636"), soft: hex("#F5F6FB"), ink: hex("#1E2148"), muted: hex("#5B6178") },
  MODERN: { band: hex("#0F766E"), accent: hex("#0F766E"), soft: hex("#EEF8F6"), ink: hex("#12302D"), muted: hex("#4C625F") },
  MINIMAL: { band: hex("#334155"), accent: hex("#334155"), soft: hex("#F8FAFC"), ink: hex("#0F172A"), muted: hex("#64748B") },
  GOLD: { band: hex("#1E2148"), accent: hex("#B8860B"), soft: hex("#FBF7EC"), ink: hex("#1E2148"), muted: hex("#5B6178") },
};

const W = 842;
const H = 595;
const FONT_DIR = path.join(process.cwd(), "assets", "fonts");
const font = (f: string) => fs.readFileSync(path.join(FONT_DIR, f));

const longDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

/** Largest size ≤ max at which text fits the width. */
function fit(text: string, f: PDFFont, max: number, width: number, min = 10) {
  let s = max;
  while (s > min && f.widthOfTextAtSize(text, s) > width) s -= 0.5;
  return s;
}

function wrap(text: string, f: PDFFont, size: number, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (f.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function centered(page: PDFPage, text: string, y: number, f: PDFFont, size: number, color: RGB, cx = W / 2) {
  page.drawText(text, { x: cx - f.widthOfTextAtSize(text, size) / 2, y, size, font: f, color });
}

function spaced(text: string) {
  return text.split("").join(" ");
}

export async function renderCertificatePdf(d: CertificatePdfData): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  pdf.setTitle(`${d.title}: certificate for ${d.name}`);
  pdf.setAuthor(d.org.brand);
  pdf.setSubject(`Certificate ${d.id}`);
  pdf.setCreator(d.org.brand);

  const [display, displayItalic, script, body, bodySemi] = await Promise.all([
    pdf.embedFont(font("PlayfairDisplay_700Bold.ttf"), { subset: true }),
    pdf.embedFont(font("PlayfairDisplay_400Regular_Italic.ttf"), { subset: true }),
    pdf.embedFont(font("GreatVibes_400Regular.ttf")),
    pdf.embedFont(font("Inter_400Regular.ttf")),
    pdf.embedFont(font("Inter_600SemiBold.ttf")),
  ]);
  const t = THEMES[d.template] ?? THEMES.CLASSIC;
  const page = pdf.addPage([W, H]);

  // ---- frame ----
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: t.soft });
  page.drawRectangle({ x: 14, y: 14, width: W - 28, height: H - 28, borderColor: t.band, borderWidth: 10 });
  page.drawRectangle({ x: 30, y: 30, width: W - 60, height: H - 60, borderColor: t.accent, borderWidth: 0.8, color: rgb(1, 1, 1) });
  // corner marks
  for (const [x, y, sx, sy] of [[38, H - 38, 1, -1], [W - 38, H - 38, -1, -1], [38, 38, 1, 1], [W - 38, 38, -1, 1]] as const) {
    page.drawLine({ start: { x, y }, end: { x: x + 26 * sx, y }, thickness: 2, color: t.accent });
    page.drawLine({ start: { x, y }, end: { x, y: y + 26 * sy }, thickness: 2, color: t.accent });
  }

  // ---- brand ----
  const top = H - 70;
  page.drawSvgPath("M3 5.5C5.5 4.3 8.6 4.2 11 5.6V19c-2.4-1.3-5.5-1.2-8 0V5.5Zm10 .1c2.4-1.4 5.5-1.3 8-.1V19c-2.5-1.2-5.6-1.3-8 0V5.6Z", {
    x: 58, y: top + 18, scale: 1.25, color: t.accent,
  });
  page.drawText(d.org.brand, { x: 92, y: top + 2, size: 15, font: bodySemi, color: t.ink });
  page.drawText(d.org.tagline, { x: 92, y: top - 12, size: 8.5, font: body, color: t.muted });

  // distinction seal
  if (d.distinction) {
    const cx = W - 104, cy = top - 6;
    page.drawCircle({ x: cx, y: cy, size: 36, color: t.accent });
    page.drawCircle({ x: cx, y: cy, size: 31, borderColor: rgb(1, 1, 1), borderWidth: 0.8 });
    centered(page, "WITH", cy + 8, bodySemi, 7.5, rgb(1, 1, 1), cx);
    centered(page, "DISTINCTION", cy - 2, bodySemi, 7.5, rgb(1, 1, 1), cx);
    centered(page, `${d.score}%`, cy - 14, bodySemi, 8, rgb(1, 1, 1), cx);
  }

  // ---- heading ----
  let y = H - 150;
  centered(page, spaced(d.kind === "path" ? "CAREER COURSE CERTIFICATE" : "CERTIFICATE OF COMPLETION"), y, bodySemi, 11, t.accent);
  y -= 30;
  centered(page, "This is to certify that", y, displayItalic, 14, t.muted);

  y -= 46;
  const nameSize = fit(d.name, display, 40, 620, 20);
  centered(page, d.name, y, display, nameSize, t.ink);
  y -= 14;
  page.drawLine({ start: { x: W / 2 - 170, y }, end: { x: W / 2 + 170, y }, thickness: 0.8, color: t.accent });

  y -= 26;
  centered(page, d.kind === "path" ? "has completed every course of the" : "has successfully completed the course", y, displayItalic, 13, t.muted);
  y -= 32;
  const titleSize = fit(d.title, display, 26, 640, 14);
  centered(page, d.title, y, display, titleSize, t.accent);

  // ---- details strip ----
  y -= 30;
  const stats: [string, string][] = [
    ["FINAL TEST SCORE", `${d.score}%`],
    ["RESULT", d.distinction ? "Passed with Distinction" : `Passed (pass mark ${d.passPercent}%)`],
  ];
  if (d.kind === "course") {
    if (d.level) stats.push(["LEVEL", d.level]);
    const dur = [d.weeks ? `${d.weeks} weeks` : "", d.lessons ? `${d.lessons} lessons` : "", d.contentHours ? `${d.contentHours} h` : ""].filter(Boolean).join(" · ");
    if (dur) stats.push(["COURSE LENGTH", dur]);
  } else if (d.courses?.length) {
    stats.push(["COURSES PASSED", `${d.courses.length} of ${d.courses.length}`]);
  }
  const boxW = 150, gap = 12;
  const totalW = stats.length * boxW + (stats.length - 1) * gap;
  let x = W / 2 - totalW / 2;
  const boxH = 40;
  for (const [label, value] of stats) {
    page.drawRectangle({ x, y: y - boxH + 12, width: boxW, height: boxH, color: t.soft, borderColor: t.accent, borderWidth: 0.5 });
    centered(page, label, y - 2, bodySemi, 6.5, t.muted, x + boxW / 2);
    centered(page, value, y - 18, bodySemi, fit(value, bodySemi, 11, boxW - 12, 7), t.ink, x + boxW / 2);
    x += boxW + gap;
  }

  // ---- skills / courses ----
  y -= boxH + 12;
  const listText = d.kind === "path" && d.courses?.length
    ? "Courses: " + d.courses.map((c) => (c.score !== null ? `${c.title} (${c.score}%)` : c.title)).join("  ·  ")
    : d.skills.length ? "Skills covered: " + d.skills.join("  ·  ") : "";
  if (listText) {
    for (const line of wrap(listText, body, 9.5, 640).slice(0, 2)) {
      centered(page, line, y, body, 9.5, t.muted);
      y -= 13;
    }
  }

  // how it was earned (useful for interviewers and placement cells)
  y -= 8;
  const earned = d.kind === "path"
    ? "Earned by passing the timed final test of every course in this Career Course."
    : "Earned by completing every lesson, the module quizzes, a hands-on project and a timed final test.";
  centered(page, earned, y, displayItalic, 10.5, t.ink);

  // ---- footer: signature, date, QR ----
  const footY = 92;
  // director's signature (assets/signature-director.png); falls back to a script-font name
  const sigPath = path.join(process.cwd(), "assets", "signature-director.png");
  if (fs.existsSync(sigPath)) {
    const sig = await pdf.embedPng(fs.readFileSync(sigPath));
    const sw = 150, sh = (sig.height / sig.width) * sw;
    page.drawImage(sig, { x: 72, y: footY + 9, width: sw, height: sh });
  } else {
    page.drawText(d.org.director, { x: 70, y: footY + 14, size: 24, font: script, color: t.ink });
  }
  page.drawLine({ start: { x: 70, y: footY + 6 }, end: { x: 260, y: footY + 6 }, thickness: 0.6, color: t.muted });
  page.drawText(`${d.org.director}, Director`, { x: 70, y: footY - 6, size: 8.5, font: bodySemi, color: t.ink });
  page.drawText(d.org.legalName, { x: 70, y: footY - 18, size: 7, font: body, color: t.muted });

  centered(page, longDate(d.issuedAt), footY + 12, bodySemi, 11, t.ink);
  page.drawLine({ start: { x: W / 2 - 70, y: footY + 6 }, end: { x: W / 2 + 70, y: footY + 6 }, thickness: 0.6, color: t.muted });
  centered(page, "Date of issue", footY - 6, body, 8, t.muted);

  const qr = QRCode.create(d.verifyUrl, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const qrSize = 64;
  const cell = qrSize / n;
  const qx = W - 70 - qrSize, qy = footY - 22;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.modules.get(r, c)) page.drawRectangle({ x: qx + c * cell, y: qy + qrSize - (r + 1) * cell, width: cell + 0.05, height: cell + 0.05, color: t.ink });
    }
  }
  const idText = `ID: ${d.id}`;
  page.drawText(idText, { x: qx - 10 - bodySemi.widthOfTextAtSize(idText, 8.5), y: qy + 34, size: 8.5, font: bodySemi, color: t.ink });
  const vText = "Scan or visit to verify";
  page.drawText(vText, { x: qx - 10 - body.widthOfTextAtSize(vText, 7.5), y: qy + 22, size: 7.5, font: body, color: t.muted });
  const site = `${d.org.site}/verify`;
  page.drawText(site, { x: qx - 10 - body.widthOfTextAtSize(site, 7.5), y: qy + 11, size: 7.5, font: body, color: t.muted });

  // ---- legal line ----
  const legal = `A skill certificate from ${d.org.brand}, a unit of ${d.org.legalName} (CIN ${d.org.cin}), ${d.org.address}. Not a government or university degree. Product and vendor names belong to their owners.`;
  const legalLines = wrap(legal, body, 6.5, 700);
  let ly = 50;
  for (const line of legalLines.slice(0, 2).reverse()) {
    centered(page, line, ly, body, 6.5, t.muted);
    ly += 8.5;
  }

  if (d.revoked) {
    page.drawText("REVOKED", { x: 190, y: 170, size: 120, font: bodySemi, color: hex("#DC2626"), opacity: 0.18, rotate: degrees(20) });
  }

  return pdf.save();
}
