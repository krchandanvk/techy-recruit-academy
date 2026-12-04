import type { Metadata } from "next";
import { requireUser, isStaff } from "@/lib/auth";
import { AppShell, SoonPanel } from "@/components/AppShell";
import { STUDENT_NAV } from "../nav";

export const metadata: Metadata = { title: "Certificates", robots: { index: false } };

export default async function CertificatesPage() {
  const user = await requireUser("/dashboard/certificates");
  return (
    <AppShell user={user} nav={STUDENT_NAV} active="/dashboard/certificates" title="Certificates"
      extraLink={isStaff(user) ? { href: "/admin", label: "Admin panel" } : undefined}>
      <SoonPanel
        title="Aapke certificates"
        phase="Phase 4"
        points={[
          "Har course ka ek free certificate, final test 60%+ pe",
          "4 designs mein se apni pasand chuno",
          "QR code se academy.techyrecruit.com/verify pe verify",
          "PDF download aur LinkedIn pe share",
        ]}
      />
    </AppShell>
  );
}
