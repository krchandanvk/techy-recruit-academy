"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { T } from "@/components/T";

/** On the static course page: admins and staff get a direct link to open the course without paying. */
export function StaffCourseLink({ slug }: { slug: string }) {
  const [staff, setStaff] = useState(false);
  useEffect(() => {
    let live = true;
    fetch("/api/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => live && setStaff(!!d?.staff))
      .catch(() => {});
    return () => { live = false; };
  }, []);
  if (!staff) return null;
  return (
    <Link href={`/learn/${slug}`} className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-2xl border-2 border-navy bg-white font-bold text-navy">
      <T hi="Admin access: course kholo (bina payment)" en="Admin access: open course (no payment)" />
    </Link>
  );
}
