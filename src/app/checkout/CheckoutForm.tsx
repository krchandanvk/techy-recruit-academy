"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { T } from "@/components/T";
import { gstFromInclusive, inr } from "@/lib/pricing";
import { useCurrency } from "@/components/Currency";
import { INDIAN_STATES } from "@/lib/states";
import ExtensionPicker, { type ExtensionOption } from "@/components/ExtensionPicker";
import { addMonthsSafe, extensionLabel } from "@/lib/extensions";

type Upgrade = { credit: number; price: number; fromLabel: string; validTill: string };
type Option = { code: string; name: string; months: number; mrp: number; price: number; priceUsd: number | null; qty?: number; upgrade: Upgrade | null; extensions?: ExtensionOption[]; accessStart?: string };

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

const COUPON_ERR: Record<string, { hi: string; en: string }> = {
  invalid: { hi: "Yeh code sahi nahi hai.", en: "This code is not valid." },
  expired: { hi: "Yeh code expire ho gaya hai.", en: "This code has expired." },
  used_up: { hi: "Is code ki limit poori ho gayi.", en: "This code has reached its limit." },
  not_for_plan: { hi: "Yeh code is plan pe nahi chalta.", en: "This code does not apply to this plan." },
  already_used: { hi: "Aap yeh code pehle use kar chuke ho.", en: "You have already used this code." },
  network: { hi: "Internet ki dikkat. Dobara try karo.", en: "Connection problem. Please try again." },
  login_required: { hi: "Coupon lagane ke liye pehle login karo.", en: "Log in first to apply a coupon." },
};

const ERR: Record<string, { hi: string; en: string }> = {
  coupon_invalid: { hi: "Coupon sahi nahi hai. Hata ke dobara try karo.", en: "The coupon is not valid. Remove it and try again." },
  coupon_expired: { hi: "Coupon expire ho gaya.", en: "The coupon has expired." },
  coupon_used_up: { hi: "Coupon ki limit poori ho gayi.", en: "The coupon has reached its limit." },
  coupon_not_for_plan: { hi: "Yeh coupon is plan pe nahi chalta.", en: "This coupon does not apply to this plan." },
  coupon_already_used: { hi: "Aap yeh coupon pehle use kar chuke ho.", en: "You have already used this coupon." },
  state_required: { hi: "Apna state chuno, GST usi se lagta hai.", en: "Choose your state; GST depends on it." },
  accept_policy: { hi: "Aage badhne ke liye refund policy maanni hogi.", en: "Please accept the refund policy to continue." },
  not_configured: { hi: "Payment abhi set up ho raha hai. Thodi der baad try karo.", en: "Payments are still being set up. Please try again later." },
  gateway_error: { hi: "Payment gateway se connect nahi ho paya. Dobara try karo.", en: "Could not reach the payment gateway. Please try again." },
  script: { hi: "Razorpay load nahi hua. Internet check karke dobara try karo.", en: "Razorpay did not load. Check your internet and try again." },
  verify: { hi: "Payment hua par confirm nahi ho paya. Ghabraiye nahi, 2 ghante mein access na mile toh payment ID ke saath academy@techyrecruit.com pe likho.", en: "Payment went through but could not be confirmed. If access does not appear within 2 hours, email academy@techyrecruit.com with your payment ID." },
  failed: { hi: "Payment fail ho gaya. Paise kate hon toh bank 5-7 din mein wapas kar deta hai.", en: "Payment failed. If money was debited, your bank reverses it in 5-7 days." },
  upgrade_unavailable: { hi: "Upgrade credit ab nahi mil sakta (30 din nikal gaye ya pehle use ho chuka). Page refresh karo.", en: "Upgrade credit is no longer available (30 days passed or already used). Please refresh the page." },
  upgrade_no_coupon: { hi: "Upgrade credit ke saath coupon nahi lagta.", en: "Coupons cannot be combined with upgrade credit." },
  usd_not_available: { hi: "USD payment abhi chalu nahi hai. INR mein pay karo.", en: "USD payments aren't available yet. Please pay in INR." },
  reward_unavailable: { hi: "Aapka 10% reward ab available nahi hai (shayad kisi aur order mein use ho gaya). Page refresh karo.", en: "Your 10% reward is no longer available (it may have been used on another order). Please refresh the page." },
  extension_invalid: { hi: "Yeh extension option is plan pe available nahi hai. Page refresh karo.", en: "This extension option is not available for this plan. Please refresh the page." },
  reward_no_upgrade: { hi: "Upgrade credit ke saath 10% reward nahi lagta.", en: "The 10% reward can't be combined with upgrade credit." },
  generic: { hi: "Kuch gadbad ho gayi. Dobara try karo.", en: "Something went wrong. Please try again." },
};

const validity = (m: number) => (m % 12 === 0 ? { hi: `${m / 12} saal`, en: m === 12 ? "1 year" : `${m / 12} years` } : { hi: `${m} mahine`, en: `${m} months` });

export default function CheckoutForm({
  option: opt, initialState, courseSlug, courseSlugs = [], pathSlug, hasReward = false,
}: {
  option: Option; initialState: string; courseSlug: string | null; courseSlugs?: string[]; pathSlug: string | null; hasReward?: boolean;
}) {
  const router = useRouter();
  const currency = useCurrency();
  const [state, setState] = useState(initialState);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; price: number; extraMonths: number; note: { hi: string; en: string }; referral?: string } | null>(null);
  const [couponErr, setCouponErr] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);

  const up = opt.upgrade;
  // Invite-a-friend reward: 10% off (same rounding as the server), not with upgrade credit.
  const [useReward, setUseReward] = useState(hasReward && !up);
  // Every price is FINAL and includes 18% GST; the breakup is shown for the invoice.
  const basePrice = up ? up.price : coupon ? coupon.price : opt.price;
  const rewardOff = useReward && !up ? Math.round(basePrice * 0.1) : 0;
  const planPrice = basePrice - rewardOff;
  // Optional Learning Access Extension: "No extension" by default, added at its
  // fixed price after any discount on the base plan. The server recomputes it.
  const [extMonths, setExtMonths] = useState(0);
  const extOptions = opt.extensions ?? [];
  const extPrice = extOptions.find((o) => o.months === extMonths)?.price ?? 0;
  const price = planPrice + extPrice;
  const gst = useMemo(() => gstFromInclusive(price, state || "Other"), [price, state]);
  const accessStart = useMemo(() => new Date(opt.accessStart ?? Date.now()), [opt.accessStart]);
  const baseMonths = opt.months + (coupon && !up ? coupon.extraMonths : 0);
  const validTill = addMonthsSafe(accessStart, baseMonths + extMonths).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

  async function applyCoupon(code = couponInput, planCode = opt.code) {
    setCouponErr(null);
    if (!code.trim()) { setCoupon(null); return; }
    setApplying(true);
    try {
      const res = await fetch("/api/checkout/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planCode, coupon: code, qty: opt.qty ?? 1, courseSlug, courseSlugs, pathSlug }),
      });
      const q = await res.json().catch(() => ({}));
      if (q.ok) setCoupon(q);
      else { setCoupon(null); setCouponErr(q.reason ?? (res.status === 401 ? "login_required" : "invalid")); }
    } catch {
      setCoupon(null); setCouponErr("network");
    } finally {
      setApplying(false);
    }
  }

  // Automatically preview the affiliate discount captured from the visitor's ?ref= link.
  // The quote endpoint validates the cookie; the order endpoint recalculates independently.
  useEffect(() => {
    if (up) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/checkout/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ planCode: opt.code, qty: opt.qty ?? 1, courseSlug, courseSlugs, pathSlug }),
        });
        const q = await res.json().catch(() => ({}));
        if (!cancelled && q.ok && q.referral) setCoupon(q);
      } catch {
        // A missing or unavailable referral must not block normal checkout.
      }
    })();
    return () => { cancelled = true; };
  }, [opt.code, opt.qty, up]);

  async function pay() {
    setErr(null);
    if (!state) return setErr("state_required");
    if (!agree) return setErr("accept_policy");
    setBusy(true);
    try {
      const res = await fetch("/api/checkout/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planCode: opt.code, courseSlug, courseSlugs, pathSlug, state, currency: "INR", noRefundAccepted: true, coupon: up ? undefined : coupon?.code, upgrade: !!up, useReward: useReward && !up, extensionMonths: extMonths || undefined }),
      });
      const data = await res.json();
      if (res.status === 401) { router.push(`/login?next=${encodeURIComponent(location.pathname + location.search)}`); return; }
      if (!res.ok) { setErr(data.error in ERR ? data.error : "generic"); setBusy(false); return; }
      if (data.free === true) { router.replace("/dashboard?paid=1&free=1"); router.refresh(); return; }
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
      <div className="rounded-2xl border-2 border-coral-dark bg-coral-tint p-4">
        <p className="flex items-center justify-between font-bold">
          <span>{opt.name}{(opt.qty ?? 1) > 1 && ` × ${opt.qty}`}</span>
          <span className="text-sm font-semibold text-ink-2"><T {...validity(opt.months)} /> <T hi="access" en="access" /></span>
        </p>
        <p className="mt-1 text-sm text-ink-3"><s>{inr(up ? opt.price : opt.mrp)}</s></p>
        <p className="font-display text-3xl font-bold tabular-nums">{inr(price, price % 1 ? 2 : 0)} <span className="text-sm font-medium text-ink-3"><T hi="GST shamil" en="incl. GST" /></span></p>
        {opt.priceUsd !== null && !up && <p className="usd-only text-xs text-ink-3">≈ ${opt.priceUsd} <T hi="(international price)" en="(international price)" /></p>}
      </div>

      {currency === "USD" && (
        <p role="note" className="mt-4 rounded-xl bg-[#FEF3C7] px-4 py-3 text-sm text-[#92400E]">
          <T
            hi="USD checkout (international cards) jald aa raha hai. Abhi payment INR mein hoga: UPI, net banking aur Indian cards chalte hain."
            en="USD checkout (international cards) is coming soon. For now payment is in INR: UPI, net banking and Indian cards work."
          />
        </p>
      )}

      <label className="mt-5 block text-sm font-semibold">
        <T hi="Aapka state (GST ke liye)" en="Your state (for GST)" />
        <select value={state} onChange={(e) => setState(e.target.value)} className={field}>
          <option value="">Chuno / Select</option>
          {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>

      {up ? (
        <div className="mt-5 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-sm text-[#166534]">
          <p className="font-bold"><T hi="Upgrade credit laga" en="Upgrade credit applied" /></p>
          <p className="mt-1">
            <T
              hi={`Aapne "${up.fromLabel}" ke liye jo diya (${inr(up.credit, 2)}), woh is plan se kat gaya. Sirf farak dena hai. Offer ${new Date(up.validTill).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })} tak.`}
              en={`What you paid for "${up.fromLabel}" (${inr(up.credit, 2)}) is taken off this plan. You pay only the difference. Offer valid till ${new Date(up.validTill).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })}.`}
            />
          </p>
          <p className="mt-1 text-xs text-ink-3"><T hi="Upgrade ke saath coupon nahi lagta." en="Coupons can't be combined with an upgrade." /></p>
        </div>
      ) : (
      <div className="mt-5">
        <label htmlFor="coupon" className="text-sm font-semibold"><T hi="Coupon ya referral code (agar hai)" en="Coupon or referral code (if any)" /></label>
        <div className="mt-1 flex gap-2">
          <input id="coupon" value={couponInput} onChange={(e) => setCouponInput(e.target.value.toUpperCase())} autoComplete="off"
            className="min-h-11 flex-1 rounded-xl border border-slate-200 bg-white px-4 uppercase outline-none focus:border-navy" />
          <button type="button" onClick={() => applyCoupon()} disabled={applying || !couponInput.trim()} aria-busy={applying || undefined}
            className="inline-flex min-h-11 min-w-24 items-center justify-center gap-2 rounded-xl bg-navy px-4 text-sm font-bold text-white disabled:opacity-60">
            {applying && <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />}
            {applying ? <T hi="Check ho raha…" en="Checking…" /> : <T hi="Lagao" en="Apply" />}
          </button>
        </div>
        {coupon && <p className="mt-2 text-sm text-[#166534]"><T {...coupon.note} /></p>}
        {couponErr && <p className="mt-2 text-sm text-coral-text"><T {...(COUPON_ERR[couponErr] ?? COUPON_ERR.invalid)} /></p>}
      </div>
      )}

      {hasReward && !up && (
        <label className="mt-5 flex items-start gap-3 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-sm">
          <input type="checkbox" checked={useReward} onChange={(e) => setUseReward(e.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
          <span>
            <strong><T hi="Invite reward: 10% off" en="Invite reward: 10% off" /></strong>
            <br />
            <T hi="Aapke dost ne aapke link se enroll kiya tha. Yeh reward is order pe use karo." en="A friend enrolled through your link. Use this reward on this order." />
          </span>
        </label>
      )}

      <ExtensionPicker
        options={extOptions}
        value={extMonths}
        onChange={setExtMonths}
        startIso={accessStart.toISOString()}
        baseMonths={baseMonths}
      />

      <dl className="mt-5 space-y-2 rounded-2xl bg-page p-4 text-sm">
        <div className="flex justify-between"><dt>MRP</dt><dd className="text-ink-3"><s>{inr(opt.mrp)}</s></dd></div>
        <div className="flex justify-between"><dt><T hi="Plan discount" en="Plan discount" /></dt><dd className="text-[#166534]">− {inr(Math.max(0, opt.mrp - opt.price))}</dd></div>
        {coupon && coupon.price < opt.price && <div className="flex justify-between"><dt><T hi={coupon.referral ? "Affiliate discount" : "Coupon discount"} en={coupon.referral ? "Affiliate discount" : "Coupon discount"} /></dt><dd className="text-[#166534]">− {inr(opt.price - coupon.price)}</dd></div>}
        {rewardOff > 0 && <div className="flex justify-between"><dt><T hi="Invite reward (10%)" en="Invite reward (10%)" /></dt><dd className="text-[#166534]">− {inr(rewardOff)}</dd></div>}
        {up && <div className="flex justify-between"><dt><T hi="Upgrade credit" en="Upgrade credit" /></dt><dd className="text-[#166534]">− {inr(up.credit, 2)}</dd></div>}
        {coupon && coupon.extraMonths > 0 && (
          <div className="flex justify-between"><dt><T hi="Extra free months" en="Extra free months" /></dt><dd className="text-[#166534]">+ {coupon.extraMonths}</dd></div>
        )}
        {extPrice > 0 && (
          <>
            <div className="flex justify-between border-t border-slate-200 pt-2"><dt><T hi="Plan price" en="Plan price" /></dt><dd className="tabular-nums">{inr(planPrice, planPrice % 1 ? 2 : 0)}</dd></div>
            <div className="flex justify-between"><dt><T hi={`Learning access extension (+${extensionLabel(extMonths).hi})`} en={`Learning access extension (+${extensionLabel(extMonths).en})`} /></dt><dd className="tabular-nums">+ {inr(extPrice)}</dd></div>
          </>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-2 font-display text-lg font-bold">
          <dt><T hi="Final payable (GST shamil)" en="Final payable (incl. GST)" /></dt>
          <dd className="tabular-nums">{inr(gst.total, 2)}</dd>
        </div>
        <div className="flex justify-between text-xs text-ink-3"><dt><T hi="Isme taxable value" en="Of which taxable value" /></dt><dd className="tabular-nums">{inr(gst.taxable, 2)}</dd></div>
        {state && gst.cgst > 0 ? (
          <div className="flex justify-between text-xs text-ink-3"><dt>CGST 9% + SGST 9%</dt><dd className="tabular-nums">{inr(gst.cgst, 2)} + {inr(gst.sgst, 2)}</dd></div>
        ) : (
          <div className="flex justify-between text-xs text-ink-3"><dt>{state ? "IGST 18%" : "GST 18%"}</dt><dd className="tabular-nums">{inr(gst.igst, 2)}</dd></div>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-semibold"><dt><T hi="Access valid till" en="Access valid till" /></dt><dd className="tabular-nums">{validTill}</dd></div>
        <p className="text-xs text-ink-3"><T hi="Checkout pe koi extra tax nahi lagta." en="No extra tax is added at checkout." /></p>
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
        {busy ? <T hi="Payment khul raha hai..." en="Opening payment..." /> : <T hi={`${inr(gst.total, gst.total % 1 ? 2 : 0)} pay karo`} en={`Pay ${inr(gst.total, gst.total % 1 ? 2 : 0)}`} />}
      </button>
      <p className="mt-3 text-center text-xs text-ink-3"><T hi="Secure payment Razorpay se: UPI, card, net banking" en="Secure payment via Razorpay: UPI, cards, net banking" /></p>
    </section>
  );
}
