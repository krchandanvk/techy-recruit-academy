import { NextResponse } from "next/server";
import { getCurrentUser, isStaff } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Tiny "who am I" for static pages (e.g. the course page shows an admin-access link to staff).
export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json(
    { loggedIn: !!user, staff: user ? isStaff(user) : false },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
