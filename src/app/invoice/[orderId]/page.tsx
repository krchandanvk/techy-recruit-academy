import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser, MANAGER_ROLES } from "@/lib/auth";
import { COMPANY } from "@/lib/company";
import { inr } from "@/lib/pricing";
import { byNum, CAREER_PATHS } from "@/data/courses";
import PrintButton from "./PrintButton";

export const metadata: Metadata = { title: "Tax invoice", robots: { index: false } };

export default async function InvoicePage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  const viewer = await requireUser(`/invoice/${orderId}`);
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { user: true, plan: true, payments: { take: 1, orderBy: { capturedAt: "desc" } } },
  });
  if (!order || order.status !== "PAID" || !order.invoiceNo) notFound();
  if (order.userId !== viewer.id && !MANAGER_ROLES.includes(viewer.role)) notFound();

  const months = order.plan.durationMonths + order.plan.bonusMonths + order.extraMonths;
  const item =
    order.plan.type === "SINGLE" ? (order.courseNums.length > 1 ? `Online courses (${order.courseNums.length}): ${order.courseNums.map((n) => byNum(n)?.title ?? "").join(", ")}` : `Online course: ${byNum(order.courseNums[0])?.title ?? ""}`)
      : order.plan.type === "PATH" ? `Online Career Course: ${CAREER_PATHS.find((p) => p.slug === order.pathSlug)?.name ?? ""} (${order.courseNums.length} courses)`
      : order.plan.type === "PICK_N" ? `Online courses: Pick Any ${order.plan.credits} (course credits)`
      : "Online courses: All-Access (all courses)";
  const extOnly = !!order.extendsOrderId;
  const extBase = extOnly ? await prisma.order.findUnique({ where: { id: order.extendsOrderId! }, select: { invoiceNo: true } }) : null;
  const intra = order.cgst > 0;
  const upgradeFrom = order.upgradeFromId ? await prisma.order.findUnique({ where: { id: order.upgradeFromId }, select: { invoiceNo: true } }) : null;
  const date = (order.invoiceDate ?? order.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
  const cell = "border border-slate-300 px-3 py-2";

  return (
    <main className="mx-auto max-w-3xl bg-white p-6 text-[13px] leading-relaxed text-navy print:max-w-none print:p-0 sm:my-8 sm:rounded-2xl sm:p-10 sm:shadow print:shadow-none">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-navy pb-4">
        <div>
          <p className="font-display text-xl font-bold">{COMPANY.legalName}</p>
          <p className="text-ink-2">({COMPANY.brand})</p>
          <p className="mt-1 max-w-sm text-ink-2">{COMPANY.shortAddress}</p>
          <p className="text-ink-2">GSTIN: {COMPANY.gstin} · CIN: {COMPANY.cin}</p>
          <p className="text-ink-2">{COMPANY.email} · {COMPANY.phone}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl font-bold">TAX INVOICE</p>
          <p>Invoice no: <strong>{order.invoiceNo}</strong></p>
          <p>Invoice date: {date}</p>
          <p className="text-ink-3">Original for recipient</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="font-semibold">Billed to</p>
          <p>{order.user.name}</p>
          <p className="text-ink-2">{order.user.email}{order.user.mobile ? ` · ${order.user.mobile}` : ""}</p>
          <p className="text-ink-2">State: {order.buyerState}</p>
        </div>
        <div className="sm:text-right">
          <p><span className="font-semibold">Place of supply:</span> {order.buyerState}</p>
          <p><span className="font-semibold">Supply type:</span> {intra ? "Intra-state (CGST + SGST)" : "Inter-state (IGST)"}</p>
          <p><span className="font-semibold">Payment:</span> Razorpay {order.payments[0]?.razorpayPaymentId ?? ""}</p>
        </div>
      </div>

      <table className="mt-5 w-full border-collapse">
        <thead className="bg-page text-left">
          <tr><th className={cell}>#</th><th className={cell}>Description</th><th className={cell}>SAC</th><th className={`${cell} text-right`}>Taxable value</th></tr>
        </thead>
        <tbody>
          <tr>
            <td className={cell}>1</td>
            <td className={cell}>{extOnly ? `Learning access extension (${order.extensionMonths} months): ${item}` : item}<br />
              {extOnly ? (
                <span className="text-ink-3">Extends existing access{extBase?.invoiceNo ? ` (invoice ${extBase.invoiceNo})` : ""} by {order.extensionMonths} months from its expiry (plan {order.plan.code})</span>
              ) : (
                <span className="text-ink-3">Access period: {months} months (plan {order.plan.code}){order.couponCode ? ` · Coupon ${order.couponCode}` : ""}</span>
              )}
              {!extOnly && order.extensionMonths > 0 && <><br /><span className="text-ink-3">Includes optional learning access extension: +{order.extensionMonths} months ({inr(order.extensionPrice)} incl. GST); total access {months + order.extensionMonths} months.</span></>}
              {order.upgradeCredit > 0 && <><br /><span className="text-ink-3">Upgrade: {inr(order.upgradeCredit, 2)} paid earlier{upgradeFrom?.invoiceNo ? ` (invoice ${upgradeFrom.invoiceNo})` : ""} adjusted.</span></>}</td>
            <td className={cell}>{COMPANY.sac}</td>
            <td className={`${cell} text-right`}>{inr(order.taxable, 2)}</td>
          </tr>
        </tbody>
      </table>

      <table className="ml-auto mt-3 w-full max-w-xs border-collapse">
        <tbody>
          <tr><td className={cell}>Taxable value</td><td className={`${cell} text-right`}>{inr(order.taxable, 2)}</td></tr>
          {intra ? (
            <>
              <tr><td className={cell}>CGST @ 9%</td><td className={`${cell} text-right`}>{inr(order.cgst, 2)}</td></tr>
              <tr><td className={cell}>SGST @ 9%</td><td className={`${cell} text-right`}>{inr(order.sgst, 2)}</td></tr>
            </>
          ) : (
            <tr><td className={cell}>IGST @ 18%</td><td className={`${cell} text-right`}>{inr(order.igst, 2)}</td></tr>
          )}
          <tr className="font-bold"><td className={cell}>Total (INR){order.plan.gstInclusive ? " — price inclusive of GST" : ""}</td><td className={`${cell} text-right`}>{inr(order.total, 2)}</td></tr>
        </tbody>
      </table>

      <p className="mt-6 text-ink-3">
        {order.plan.gstInclusive && <>The amount paid is inclusive of GST; taxable value = amount ÷ 1.18. </>}
        Tax payable on reverse charge: No. This is a computer-generated invoice and does not require a signature.
        Purchases are non-refundable as per our Refund and Cancellation Policy ({COMPANY.academyUrl}/legal/refund).
        Registered office: {COMPANY.registeredOffice}.
      </p>
      <div className="mt-6 print:hidden"><PrintButton /></div>
    </main>
  );
}
