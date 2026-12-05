"use server";
import { prisma } from "@/lib/db";
import { byNum } from "@/data/courses";

export type WaitlistState = { ok?: boolean; error?: "email" | "course" | "server" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "Launch pe batana": save an email for a course that isn't ready yet. */
export async function joinWaitlist(_prev: WaitlistState, fd: FormData): Promise<WaitlistState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const courseNum = Number(fd.get("courseNum"));
  if (!EMAIL.test(email)) return { error: "email" };
  if (!Number.isInteger(courseNum) || !byNum(courseNum)) return { error: "course" };
  try {
    await prisma.waitlist.upsert({
      where: { email_courseNum: { email, courseNum } },
      create: { email, courseNum },
      update: {},
    });
    return { ok: true };
  } catch {
    return { error: "server" };
  }
}
