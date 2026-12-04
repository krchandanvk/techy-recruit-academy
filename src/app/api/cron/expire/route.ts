import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";

// Daily job (vercel.json): marks lapsed access as EXPIRED. Access checks already
// compare expiryAt with now, so courses lock on time even before this runs.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { count } = await prisma.entitlement.updateMany({
    where: { status: "ACTIVE", expiryAt: { lte: new Date() } },
    data: { status: "EXPIRED" },
  });
  return NextResponse.json({ ok: true, expired: count });
}
