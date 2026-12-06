import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { COMPANY } from "@/lib/company";

/**
 * Transactional email through Amazon SES (SMTP interface).
 *
 * Env (Vercel):
 *   SMTP_HOST   e.g. email-smtp.ap-south-1.amazonaws.com
 *   SMTP_PORT   587 (STARTTLS) or 465 (TLS)
 *   SMTP_USER   SES SMTP username (not the AWS access key of a person)
 *   SMTP_PASS   SES SMTP password
 *   EMAIL_FROM  e.g. "Techy Recruit Academy <academy@techyrecruit.com>" (verified SES identity)
 *   EMAIL_ADMIN optional, where staff alerts go (defaults to the support email)
 *
 * When SMTP is not configured nothing is sent and nothing breaks.
 * A failed send is logged and never stops a payment or form from completing.
 */
let transport: Transporter | null | undefined;

function getTransport() {
  if (transport !== undefined) return transport;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return (transport = null);
  const port = Number(SMTP_PORT || 587);
  transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  return transport;
}

export const emailEnabled = () => !!getTransport() && !!process.env.EMAIL_FROM;
export const adminEmail = () => process.env.EMAIL_ADMIN || COMPANY.email;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Simple branded layout. `lines` are paragraphs (already plain text; escaped here). */
function layout(opts: { heading: string; lines: string[]; cta?: { label: string; href: string }; foot?: string }) {
  const p = opts.lines.map((l) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#1f2340">${esc(l)}</p>`).join("");
  const btn = opts.cta
    ? `<p style="margin:22px 0"><a href="${esc(opts.cta.href)}" style="background:#cc4636;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:12px;display:inline-block">${esc(opts.cta.label)}</a></p>`
    : "";
  const html = `<!doctype html><html><body style="margin:0;background:#f5f6fb;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:16px;overflow:hidden">
<tr><td style="background:#1e2148;padding:18px 24px"><span style="color:#f07467;font-weight:700;font-size:18px">${esc(COMPANY.brand)}</span><br><span style="color:#e2e4f3;font-size:12px">${esc(COMPANY.tagline)}</span></td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 16px;font-size:20px;color:#1e2148">${esc(opts.heading)}</h1>${p}${btn}
<p style="margin:18px 0 0;font-size:13px;color:#64748b">${esc(opts.foot ?? `Koi sawaal? Is email ka reply karo ya likho ${COMPANY.email}.`)}</p></td></tr>
<tr><td style="padding:14px 24px;background:#f5f6fb;font-size:11px;color:#64748b">${esc(COMPANY.brand)} is a unit of ${esc(COMPANY.legalName)} · ${esc(COMPANY.shortAddress)}</td></tr>
</table></td></tr></table></body></html>`;
  const text = [opts.heading, "", ...opts.lines, ...(opts.cta ? ["", `${opts.cta.label}: ${opts.cta.href}`] : []), "", COMPANY.brand].join("\n");
  return { html, text };
}

export async function sendEmail(to: string, subject: string, body: Parameters<typeof layout>[0], headers?: Record<string, string>) {
  const t = getTransport();
  const from = process.env.EMAIL_FROM;
  if (!t || !from) {
    console.info(`[email] skipped (SMTP not configured): ${subject}`);
    return false;
  }
  try {
    const { html, text } = layout(body);
    await t.sendMail({ from, to, subject, html, text, replyTo: COMPANY.email, headers });
    return true;
  } catch (e) {
    console.error(`[email] failed: ${subject}`, (e as Error).message);
    return false;
  }
}

const url = (path: string) => `${COMPANY.academyUrl}${path}`;

// ---------- the emails ----------

export function emailPaymentSuccess(p: { to: string; name: string; label: string; amount: string; invoiceNo: string | null; orderId: string; isCredits: boolean }) {
  return sendEmail(p.to, `Payment mil gaya: ${p.label}`, {
    heading: `Shukriya ${p.name}, aapka course khul gaya hai!`,
    lines: [
      `Humein ${p.amount} (GST shamil) ka payment mil gaya hai: ${p.label}.`,
      p.isCredits
        ? "Dashboard mein 'Courses chuno' se apni pasand ke courses unlock karo."
        : "Aapke courses ab dashboard mein hain. Roz 15 minute se shuru karo.",
      p.invoiceNo ? `GST invoice: ${p.invoiceNo}. Dashboard se kabhi bhi dekh aur print kar sakte ho.` : "GST invoice dashboard mein milega.",
    ],
    cta: { label: p.isCredits ? "Courses chuno" : "Padhai shuru karo", href: url(p.isCredits ? "/dashboard/choose" : "/dashboard") },
  });
}

export function emailInviteReward(p: { to: string; name: string }) {
  return sendEmail(p.to, "Aapke dost ne enroll kiya: reward chuno", {
    heading: `Badhai ho ${p.name}!`,
    lines: [
      "Aapke invite link se ek dost ne Techy Recruit Academy mein course kharida.",
      "Aapka reward taiyaar hai. Chuno: agli kharid pe 10% off, ya apne kisi plan pe 1 mahina extra (chahe plan chal raha ho ya expire ho chuka ho).",
    ],
    cta: { label: "Reward chuno", href: url("/dashboard/invite") },
  });
}

export function emailAffiliateApplied(p: { to: string; name: string }) {
  return sendEmail(p.to, "Affiliate application mil gayi", {
    heading: `Shukriya ${p.name}!`,
    lines: ["Aapki affiliate application hamein mil gayi hai. Team 2-3 working days mein review karegi.", "Approve hote hi aapko referral link mil jaayega."],
    cta: { label: "Status dekho", href: url("/dashboard/affiliate") },
  });
}

export function emailAffiliateNewApplication(p: { name: string; email: string; type: string; promoteVia: string }) {
  return sendEmail(adminEmail(), `Nayi affiliate application: ${p.name}`, {
    heading: "Nayi affiliate application",
    lines: [`${p.name} (${p.email}) · ${p.type}`, `Promote kaise karenge: ${p.promoteVia}`],
    cta: { label: "Review karo", href: url("/admin/affiliates") },
    foot: "Ye email admin ke liye hai.",
  });
}

export function emailAffiliateApproved(p: { to: string; name: string; code: string; rate: number }) {
  return sendEmail(p.to, "Aap Techy Recruit Academy affiliate ban gaye!", {
    heading: `Badhai ho ${p.name}, application approve ho gayi`,
    lines: [
      `Aapka referral code: ${p.code}`,
      `Aapka link: ${url(`/?ref=${p.code}`)}`,
      `Is link se (ya checkout pe aapka code daal ke) har successful purchase pe aapko ${p.rate}% commission milega (GST ke bina wale amount pe).`,
      "Dashboard mein apni kamai aur payout details dekho, aur apni UPI ID save kar do.",
    ],
    cta: { label: "Affiliate dashboard", href: url("/dashboard/affiliate") },
  });
}

export function emailAffiliateRejected(p: { to: string; name: string; note: string | null }) {
  return sendEmail(p.to, "Affiliate application ka update", {
    heading: `Hi ${p.name}`,
    lines: [
      `Abhi hum aapki affiliate application approve nahi kar paaye${p.note ? `: ${p.note}` : "."}`,
      "Aap details sudhaar ke dobara apply kar sakte ho.",
    ],
    cta: { label: "Dobara apply karo", href: url("/dashboard/affiliate") },
  });
}
