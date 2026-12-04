"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { T } from "@/components/T";
import { gstBreakup, inr } from "@/lib/pricing";
import { INDIAN_STATES } from "@/lib/states";

type Option = { d: "6m" | "12m"; code: string; mrp: number; price: number; paid: number; bonus: number };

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
  state_required: { hi: "Apna state chuno, GST usi se lagta hai.", en: "Choose your state; GST depends on it." },
  accept_policy: { hi: "Aage badhne ke liye refund policy maanni hogi.", en: "Please accept the refund policy to continue." },
  not_configured: { hi: "Payment abhi set up ho raha hai. Thodi der baad try karo.", en: "Payments are still being set up. Please try again later." },
  gateway_error: { hi: "Payment gateway se connect nahi ho paya. Dobara try karo.", en: "Could not reach the payment gateway. Please try again." },
  script: { hi: "Razorpay load nahi hua. Internet check karke dobara try karo.", en: "Razorpay did not load. Check your internet and try again." },
  verify: { hi: "Payment hua par confirm nahi ho paya. Ghabraiye nahi, 2 ghante mein access na mile toh payment ID ke saath career@techyrecruit.com pe likho.", en: "Payment went through but could not be confirmed. If access does not appear within 2 hours, email career@techyrecruit.com with your payment ID." },
  failed: { hi: "Payment fail ho gaya. Paise kate hon toh bank 5-7 din mein wapas kar deta hai.", en: "Payment failed. If money was debited, your bank reverses it in 5-7 days." },
  generic: { hi: "Kuch gadbad ho gayi. Dobara try karo.", en: "Something went wrong. Please try again." },
};

export default function CheckoutForm({
  options, initialDuration, initialState, courseSlug, pathSlug,
}: {
  options: Option[]; initialDuration: "6m" | "12m"; initialState: string; courseSlug: string | null; pathSlug: string | null;
}) {
  const router = useRouter();
  const [d, setD] = useState<"6m" | "12m">(options.some((o) => o.d === initialDuration) ? initialDuration : options[0].d);
  const [state, setState] = useState(initialState);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const opt = options.find((o) => o.d === d)!;
  const gst = useMemo(() => (state ? gstBreakup(opt.price, state) : null), [opt.price, state]);

  async function pay() {
    setErr(null);
    if (!state) return setErr("state_required");
    if (!agree) return setErr("accept_policy");
    setBusy(true);
    try {
      const res = await fetch("/api/checkout/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planCode: opt.code, courseSlug, pathSlug, state, noRefundAccepted: true }),
      });
      const data = await res.json();
      if (res.status === 401) { router.push(`/login?next=${encodeURIComponent(location.pathname + location.search)}`); return; }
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
          const v = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          });
          if (v.ok) { router.replace("/dashboard?paid=1"); router.refresh(); }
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

  const field = "mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";

  return (
    <section className="card p-6">
      <fieldset>
        <legend className="font-display text-lg font-bold"><T hi="Plan ki avadhi chuno" en="Choose plan length" /></legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {options.map((o) => (
            <label key={o.d} className={`cursor-pointer rounded-2xl border-2 p-4 ${d === o.d ? "border-coral-dark bg-coral-tint" : "border-slate-200"}`}>
              <input type="radio" name="duration" value={o.d} checked={d === o.d} onChange={() => setD(o.d)} className="sr-only" />
              <span className="flex items-center justify-between font-bold">
                <T hi={`${o.paid} mahine + ${o.bonus} FREE`} en={`${o.paid} months + ${o.bonus} FREE`} />
                {o.d === "12m" && <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] text-white">Best value</span>}
              </span>
              <span className="mt-1 block text-sm text-ink-3"><s>{inr(o.mrp)}</s></span>
              <span className="block font-display text-2xl font-bold">{inr(o.price)} <span className="text-sm font-medium text-ink-2">+ GST</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block text-sm font-semibold">
        <T hi="Aapka state (GST ke liye)" en="Your state (for GST)" />
        <select value={state} onChange={(e) => setState(e.target.value)} className={field}>
          <option value="">Chuno / Select</option>
          {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>

      <dl className="mt-5 space-y-2 rounded-2xl bg-page p-4 text-sm">
        <div className="flex justify-between"><dt>MRP</dt><dd className="text-ink-3"><s>{inr(opt.mrp)}</s></dd></div>
        <div className="flex justify-between"><dt><T hi="Launch discount" en="Launch discount" /></dt><dd className="text-[#166534]">− {inr(opt.mrp - opt.price)}</dd></div>
        <div className="flex justify-between"><dt><T hi="Price (GST se pehle)" en="Price (before GST)" /></dt><dd>{inr(opt.price, 2)}</dd></div>
        {gst && gst.cgst > 0 && (
          <>
            <div className="flex justify-between"><dt>CGST 9%</dt><dd>{inr(gst.cgst, 2)}</dd></div>
            <div className="flex justify-between"><dt>SGST 9%</dt><dd>{inr(gst.sgst, 2)}</dd></div>
          </>
        )}
        {gst && gst.igst > 0 && <div className="flex justify-between"><dt>IGST 18%</dt><dd>{inr(gst.igst, 2)}</dd></div>}
        <div className="flex justify-between border-t border-slate-200 pt-2 font-display text-lg font-bold">
          <dt><T hi="Kul rakam" en="Total" /></dt>
          <dd>{gst ? inr(gst.total, 2) : <span className="text-sm font-medium text-ink-3"><T hi="State chuno" en="Select state" /></span>}</dd>
        </div>
      </dl>

      <label className="mt-5 flex items-start gap-3 text-sm">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
        <span>
          <T
            hi={<>Main samajhta hoon ki price market se bahut kam hai aur yeh purchase <strong>non-refundable</strong> hai (sirf double ya failed payment wapas hota hai). <Link href="/legal/refund" target="_blank" className="text-coral-text underline">Refund policy</Link></>}
            en={<>I understand prices are far below market rates and this purchase is <strong>non-refundable</strong> (only duplicate or failed payments are returned). <Link href="/legal/refund" target="_blank" className="text-coral-text underline">Refund policy</Link></>}
          />
        </span>
      </label>

      {err && <p role="alert" className="mt-4 rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-text"><T {...ERR[err]} /></p>}

      <button type="button" onClick={pay} disabled={busy} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-coral-dark px-6 font-bold text-white disabled:opacity-60">
        {busy ? <T hi="Payment khul raha hai..." en="Opening payment..." /> : gst ? <T hi={`${inr(gst.total, 2)} pay karo`} en={`Pay ${inr(gst.total, 2)}`} /> : <T hi="Pay karo" en="Pay now" />}
      </button>
      <p className="mt-3 text-center text-xs text-ink-3"><T hi="Secure payment Razorpay se: UPI, card, net banking" en="Secure payment via Razorpay: UPI, cards, net banking" /></p>
    </section>
  );
}
