import { NextResponse, type NextRequest } from "next/server";
import { runReminders } from "@/lib/reminders";

export const maxDuration = 300;

// Daily job (vercel.json), 9:00 AM India time: study, inactivity and expiry reminder emails.
// With an hourly cron (Vercel Pro) set REMINDER_HOURLY=1 so daily reminders go at each learner's chosen hour.
// ?dry=1 only counts what would be sent.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const dryRun = req.nextUrl.searchParams.get("dry") === "1";
  const counts = await runReminders(new Date(), { hourly: process.env.REMINDER_HOURLY === "1", dryRun });
  console.info("[reminders]", JSON.stringify(counts));
  return NextResponse.json({ ok: true, dryRun, ...counts });
}
