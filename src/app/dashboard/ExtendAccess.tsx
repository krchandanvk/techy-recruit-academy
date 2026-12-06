"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { T } from "@/components/T";
import ExtensionPicker, { type ExtensionOption } from "@/components/ExtensionPicker";
import { gstFromInclusive, inr } from "@/lib/pricing";
import { INDIAN_STATES } from "@/lib/states";

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void };
  }
}

function loadRazorpay(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

const ERR: Record<string, { hi: string; en: string }> = {
  choose: { hi: "Pehle extension ki avadhi chuno.", en: "Choose an extension period first." },
  state_required: { hi: "Apna state chuno, GST usi se lagta hai.", en: "Choose your state; GST depends on it." },
  accept_policy: { hi: "Aage badhne ke liye refund policy maanni hogi.", en: "Please accept the refund policy to continue." },
  extension_invalid: { hi: "Yeh extension option available nahi hai. Page refresh karo.", en: "This extension option is not available. Please refresh the page." },
  extension_unavailable: { hi: "Is plan pe extension ab available nahi hai. Page refresh karo.", en: "An extension is no longer available for this plan. Please refresh the page." },
  payments_off: { hi: "Payments abhi band hain.", en: "Payments are not open yet." },
  not_configured: { hi: "Payment abhi set up ho raha hai. Thodi der baad try karo.", en: "Payments are still being set up. Please try again later." },
  gateway_error: { hi: "Payment gateway se connect nahi ho paya. Dobara try karo.", en: "Could not reach the payment gateway. Please try again." },
  script: { hi: "Razorpay load nahi hua. Internet check karke dobara try karo.", en: "Razorpay did not load. Check your internet and try again." },
  verify: { hi: "Payment hua par confirm nahi ho paya. 2 ghante mein access na badhe toh payment ID ke saath academy@techyrecruit.com pe likho.", en: "Payment went through but could not be confirmed. If your access is not extended within 2 hours, email academy@techyrecruit.com with your payment ID." },
  failed: { hi: "Payment fail ho gaya. Paise kate hon toh bank 5-7 din mein wapas kar deta hai.", en: "Payment failed. If money was debited, your bank reverses it in 5-7 days." },
  generic: { hi: "Kuch gadbad ho gayi. Dobara try karo.", en: "Something went wrong. Please try again." },
};

export default function ExtendAccess({
  orderId, label, options, currentExpiry, initialState,
}: {
  orderId: string; label: string; options: ExtensionOption[]; currentExpiry: string; initialState: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [months, setMonths] = useState(0);
  const [state, setState] = useState(initialState);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const now = useMemo(() => new Date(), []);
  const expiry = new Date(currentExpiry);
  const start = expiry > now ? expiry : now;
  const price = options.find((o) => o.months === months)?.price ?? 0;
  const gst = gstFromInclusive(price, state || "Other");
  const ended = expiry <= now;
  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

  async function pay() {
    setErr(null);
    if (!months) return setErr("choose");
    if (!state) return setErr("state_required");
    if (!agree) return setErr("accept_policy");
    setBusy(true);
    try {
      const res = await fetch("/api/checkout/extend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, months, state, noRefundAccepted: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) { router.push("/login?next=/dashboard"); return; }
      if (!res.ok) { setErr(data.error in ERR ? data.error : "generic"); setBusy(false); return; }
      if (!(await loadRazorpay()) || !window.Razorpay) { setErr("script"); setBusy(false); return; }
      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        order_id: data.razorpayOrderId,
        name: "Techy Recruit Academy",
        description: data.description,
        prefill: data.prefill,
        notes: { orderId: data.orderId },
        theme: { color: "#1E2148" },
        handler: async (r: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          const v = await fetch("/api/checkout/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
          if (v.ok) { router.replace("/dashboard?extended=1"); router.refresh(); }
          else { setErr("verify"); setBusy(false); }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", () => { setErr("failed"); setBusy(false); });
      rzp.open();
    } catch {
      setErr("generic");
      setBusy(false);
    }
  }

  return (
    <li className="px-5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold">{label}</p>
          <p className="text-sm text-ink-2">
            {ended ? <T hi={`Access ${fmt(expiry)} ko khatam hua`} en={`Access ended on ${fmt(expiry)}`} /> : <T hi={`Access ${fmt(expiry)} tak`} en={`Access till ${fmt(expiry)}`} />}
          </p>
        </div>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
          className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-navy">
          {open ? <T hi="Band karo" en="Close" /> : <T hi="Access badhao" en="Extend access" />}
        </button>
      </div>

      {open && (
        <div className="mt-2">
          <ExtensionPicker options={options} value={months} onChange={setMonths} startIso={start.toISOString()} baseMonths={0} name={`ext-${orderId}`} />

          <label className="mt-4 block text-sm font-semibold">
            <T hi="Aapka state (GST ke liye)" en="Your state (for GST)" />
            <select value={state} onChange={(e) => setState(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15">
              <option value="">Chuno / Select</option>
              {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>

          {months > 0 && (
            <dl className="mt-4 space-y-2 rounded-2xl bg-page p-4 text-sm">
              <div className="flex justify-between"><dt><T hi="Learning access extension" en="Learning access extension" /></dt><dd className="tabular-nums">{inr(price)}</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-2 font-display text-lg font-bold"><dt><T hi="Final payable (GST shamil)" en="Final payable (incl. GST)" /></dt><dd className="tabular-nums">{inr(gst.total, 2)}</dd></div>
              <div className="flex justify-between text-xs text-ink-3"><dt><T hi="Isme taxable value" en="Of which taxable value" /></dt><dd className="tabular-nums">{inr(gst.taxable, 2)}</dd></div>
              {state && gst.cgst > 0 ? (
                <div className="flex justify-between text-xs text-ink-3"><dt>CGST 9% + SGST 9%</dt><dd className="tabular-nums">{inr(gst.cgst, 2)} + {inr(gst.sgst, 2)}</dd></div>
              ) : (
                <div className="flex justify-between text-xs text-ink-3"><dt>{state ? "IGST 18%" : "GST 18%"}</dt><dd className="tabular-nums">{inr(gst.igst, 2)}</dd></div>
              )}
            </dl>
          )}

          <label className="mt-4 flex items-start gap-3 text-sm">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
            <span>
              <T
                hi={<>Main samajhta hoon ki yeh purchase <strong>non-refundable</strong> hai (sirf double ya failed payment wapas hota hai). <Link href="/legal/refund" target="_blank" className="text-coral-text underline">Refund policy</Link></>}
                en={<>I understand this purchase is <strong>non-refundable</strong> (only duplicate or failed payments are returned). <Link href="/legal/refund" target="_blank" className="text-coral-text underline">Refund policy</Link></>}
              />
            </span>
          </label>

          {err && <p role="alert" className="mt-3 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text"><T {...ERR[err]} /></p>}

          <button type="button" onClick={pay} disabled={busy || !months}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-coral-dark px-6 font-bold text-white disabled:opacity-60">
            {busy ? <T hi="Payment khul raha hai..." en="Opening payment..." />
              : months ? <T hi={`${inr(gst.total, gst.total % 1 ? 2 : 0)} pay karke access badhao`} en={`Pay ${inr(gst.total, gst.total % 1 ? 2 : 0)} and extend`} />
              : <T hi="Extension chuno" en="Choose an extension" />}
          </button>
        </div>
      )}
    </li>
  );
}
