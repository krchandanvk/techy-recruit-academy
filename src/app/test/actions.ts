"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { CertificateTemplate } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { startAttempt, submitAttempt, TEMPLATES, type TestResult } from "@/lib/certificates";

/** "Test shuru karo": start or resume an attempt, then open it. */
export async function startTest(fd: FormData) {
  const slug = String(fd.get("slug") ?? "");
  const user = await requireUser(`/test/${slug}`);
  let id: string;
  try {
    id = await startAttempt(user, slug);
  } catch (e) {
    redirect(`/test/${slug}?error=${encodeURIComponent((e as Error).message)}`);
  }
  redirect(`/test/${slug}/attempt/${id}`);
}

/** Submit answers (indexes in the order shown). Marking happens on the server. */
export async function submitTest(attemptId: string, answers: number[], blurCount: number): Promise<TestResult> {
  const user = await requireUser();
  const r = await submitAttempt(user, attemptId, Array.isArray(answers) ? answers.slice(0, 100) : [], blurCount);
  revalidatePath("/dashboard/certificates");
  return r;
}

/** The learner picks a certificate design; only the look changes, the ID stays. */
export async function chooseTemplate(fd: FormData) {
  const user = await requireUser();
  const id = String(fd.get("id") ?? "");
  const template = String(fd.get("template") ?? "") as CertificateTemplate;
  if (!TEMPLATES.some((t) => t.id === template)) redirect(`/certificate/${id}`);
  await prisma.certificate.updateMany({ where: { id, userId: user.id, status: "valid" }, data: { template } });
  revalidatePath(`/certificate/${id}`);
  redirect(`/certificate/${id}?design=1`);
}
