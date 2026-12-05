import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { checkUnsubToken } from "@/lib/reminders";

// One-click unsubscribe (RFC 8058): mail apps POST here from the List-Unsubscribe header.
export async function POST(req: NextRequest) {
  const u = req.nextUrl.searchParams.get("u") ?? "";
  const t = req.nextUrl.searchParams.get("t") ?? "";
  if (!checkUnsubToken(u, t)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  await prisma.user.updateMany({ where: { id: u }, data: { emailReminders: false } });
  return NextResponse.json({ ok: true });
}

// A person opening the link lands on the confirm page instead (link scanners must not unsubscribe anyone).
export async function GET(req: NextRequest) {
  const dest = new URL("/unsubscribe", req.nextUrl.origin);
  req.nextUrl.searchParams.forEach((v, k) => dest.searchParams.set(k, v));
  return NextResponse.redirect(dest);
}
