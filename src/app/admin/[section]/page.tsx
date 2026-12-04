import { notFound } from "next/navigation";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { AppShell, SoonPanel } from "@/components/AppShell";
import { ADMIN_NAV, SOON } from "../nav";

export default async function AdminSoonPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const info = SOON[section];
  if (!info) notFound();
  const user = await requireRole(STAFF_ROLES, `/admin/${section}`);
  return (
    <AppShell user={user} nav={ADMIN_NAV} active={`/admin/${section}`} title={info.title}
      extraLink={{ href: "/dashboard", label: "Student view" }}>
      <SoonPanel {...info} />
    </AppShell>
  );
}
