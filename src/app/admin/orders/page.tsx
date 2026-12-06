import type { Metadata } from "next";
import Link from "next/link";
import type { OrderStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth";
import { AppShell, StatCard } from "@/components/AppShell";
import { inr } from "@/lib/pricing";
import { byNum, CAREER_PATHS } from "@/data/courses";
import { ADMIN_NAV } from "../nav";
import { fmtDateTime } from "@/lib/dates";

export const metadata: Metadata = { title: "Orders | Admin", robots: { index: false } };

const STYLE: Record<OrderStatus, string> = {
  PAID: "bg-[#DCFCE7] text-[#166534]",
  PENDING: "bg-[#FEF3C7] text-[#92400E]",
  FAILED: "bg-coral-tint text-coral-text",
  REFUNDED: "bg-slate-100 text-ink-3",
};

export default async function AdminOrders({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const user = await requireRole(MANAGER_ROLES, "/admin/orders");
  const { status } = await searchParams;
  const filter = ["PAID", "PENDING", "FAILED", "REFUNDED"].includes(status ?? "") ? (status as OrderStatus) : undefined;

  const [orders, paid] = await Promise.all([
    prisma.order.findMany({
      where: { status: filter },
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { user: { select: { id: true, name: true, email: true } }, plan: true, payments: { select: { razorpayPaymentId: true } } },
    }),
    prisma.order.aggregate({ where: { status: "PAID" }, _count: true, _sum: { total: true, taxable: true, cgst: true, sgst: true, igst: true } }),
  ]);
  const gst = (paid._sum.cgst ?? 0) + (paid._sum.sgst ?? 0) + (paid._sum.igst ?? 0);

  const baseItem = (o: (typeof orders)[number]) =>
    o.plan.type === "SINGLE" ? (o.courseNums.length > 1 ? `${o.courseNums.length} courses: ${o.courseNums.map((n) => byNum(n)?.title).join(", ")}` : byNum(o.courseNums[0])?.title)
      : o.plan.type === "PATH" ? `${CAREER_PATHS.find((p) => p.slug === o.pathSlug)?.name ?? "Career"} path`
      : o.plan.name;
  const item = (o: (typeof orders)[number]) =>
    o.extendsOrderId ? `Access extension +${o.extensionMonths}m: ${baseItem(o)}`
      : o.extensionMonths > 0 ? `${baseItem(o)} + ${o.extensionMonths}m extension (₹${o.extensionPrice})` : baseItem(o);

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/orders" title="Orders & payments"
      extraLink={{ href: "/dashboard", label: "Student view" }}>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Paid orders" value={paid._count} />
        <StatCard label="Revenue (GST ke saath)" value={inr(Math.round(paid._sum.total ?? 0))} />
        <StatCard label="GST collected" value={inr(Math.round(gst))} hint={`Taxable ${inr(Math.round(paid._sum.taxable ?? 0))}`} />
      </div>
      <nav className="mt-6 flex flex-wrap gap-2 text-sm">
        {["", "PAID", "PENDING", "FAILED", "REFUNDED"].map((s) => (
          <Link key={s || "all"} href={s ? `/admin/orders?status=${s}` : "/admin/orders"}
            className={`rounded-full px-4 py-2 font-semibold ${(filter ?? "") === s ? "bg-navy text-white" : "bg-white shadow-sm"}`}>
            {s || "All"}
          </Link>
        ))}
      </nav>
      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="text-xs text-ink-3">
            <tr><th className="p-3">Date</th><th className="p-3">Student</th><th className="p-3">Item</th><th className="p-3">Plan</th><th className="p-3">State</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Payment ID</th><th className="p-3">Invoice</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-slate-100">
                <td className="p-3 text-ink-3">{fmtDateTime(o.createdAt)}</td>
                <td className="p-3"><Link href={`/admin/students/${o.user.id}`} className="font-semibold text-navy hover:text-coral-text">{o.user.name}</Link><br /><span className="text-xs text-ink-3">{o.user.email}</span></td>
                <td className="p-3">{item(o)}</td>
                <td className="p-3 text-xs">{o.plan.code}</td>
                <td className="p-3 text-xs">{o.buyerState}</td>
                <td className="p-3 font-semibold">{inr(o.total, 2)}</td>
                <td className="p-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STYLE[o.status]}`}>{o.status}</span></td>
                <td className="p-3 font-mono text-xs">{o.payments[0]?.razorpayPaymentId ?? "—"}</td>
                <td className="p-3 text-xs">{o.invoiceNo ? <Link href={`/invoice/${o.id}`} className="text-coral-text underline">{o.invoiceNo}</Link> : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <p className="p-5 text-sm text-ink-2">Abhi koi order nahi.</p>}
      </div>
    </AppShell>
  );
}
