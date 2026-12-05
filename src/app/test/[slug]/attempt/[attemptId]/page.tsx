import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { loadAttempt } from "@/lib/certificates";
import { loadCourse } from "@/lib/learn";
import { FinalTest } from "@/components/learn/FinalTest";
import { Protect } from "@/components/learn/Protect";
import { T } from "@/components/T";

export const metadata: Metadata = { title: "Certificate test", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AttemptPage({ params }: { params: Promise<{ slug: string; attemptId: string }> }) {
  const { slug, attemptId } = await params;
  const user = await requireUser(`/test/${slug}/attempt/${attemptId}`);
  const [course, data] = await Promise.all([loadCourse(slug), loadAttempt(user, attemptId)]);
  if (!course || !data || data.attempt.courseNum !== course.num) notFound();
  if (data.attempt.submittedAt) redirect(`/test/${slug}`);

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <Protect />
      <header className="flex items-center justify-between py-5">
        <div>
          <p className="text-xs font-semibold text-ink-3">Techy Recruit Academy · <T hi="Certificate test" en="Certificate test" /></p>
          <h1 className="font-display text-xl font-bold">{course.title}</h1>
        </div>
        <Link href={`/test/${slug}`} className="text-sm font-semibold text-ink-2"><T hi="Bahar jao" en="Exit" /></Link>
      </header>
      <div className="protected">
        <FinalTest attemptId={attemptId} slug={slug} questions={data.questions} endsAt={data.endsAt.toISOString()} />
      </div>
      <p className="mt-6 text-xs text-ink-3">
        <T hi="Bahar jaane pe bhi timer chalta rahega. Usi page pe wapas aake test jaari rakh sakte ho." en="The timer keeps running if you leave. Come back to this page to carry on." />
      </p>
    </main>
  );
}
