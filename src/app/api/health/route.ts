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
    const err = e as { name?: string; errorCode?: string; code?: string; message?: string };
    // First line only, with any URL credentials masked, so no secret can leak.
    const reason = String(err.message ?? "")
      .split("\n").map((l) => l.trim()).filter(Boolean).slice(-1)[0]
      ?.replace(/\/\/[^@\s]*@/g, "//***@")
      .slice(0, 200);
    console.error("health db error", err.name, err.errorCode ?? err.code, reason);
    return NextResponse.json(
      { ok: false, db: "error", type: err.name, code: err.errorCode ?? err.code ?? "unknown", reason },
      { status: 500 },
    );
  }
}
