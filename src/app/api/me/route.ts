import { NextResponse } from "next/server";
import { getCurrentUser, isStaff } from "@/lib/auth";
import { ensureRefCode } from "@/lib/referrals";

export const dynamic = "force-dynamic";

// Tiny "who am I" for static pages: the course page shows an admin-access link to
// staff, and puts the learner's invite code in the share link.
export async function GET() {
  const user = await getCurrentUser();
  let refCode: string | null = null;
  if (user) {
    try { refCode = await ensureRefCode(user); } catch { refCode = null; }
  }
  return NextResponse.json(
    { loggedIn: !!user, staff: user ? isStaff(user) : false, refCode },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
