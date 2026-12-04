import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

// Public health check: confirms the app can reach the database. Returns counts only.
export async function GET() {
  try {
    const [categories, courses, plans] = await Promise.all([
      prisma.category.count(),
      prisma.course.count(),
      prisma.plan.count(),
    ]);
    return NextResponse.json({ ok: true, db: "connected", categories, courses, plans });
  } catch (e) {
    const code = (e as { errorCode?: string; code?: string })?.errorCode ?? (e as { code?: string })?.code ?? "unknown";
    return NextResponse.json({ ok: false, db: "error", code }, { status: 500 });
  }
}
