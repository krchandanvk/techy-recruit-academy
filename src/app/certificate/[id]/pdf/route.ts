import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { certificateDetails, TEST } from "@/lib/certificates";
import { renderCertificatePdf } from "@/lib/certificate-pdf";
import { COMPANY } from "@/lib/company";
import { byNum, CAREER_PATHS } from "@/data/courses";

export const runtime = "nodejs";

// Downloadable certificate PDF. Public, like the certificate page: the ID is what a recruiter verifies.
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const d = await certificateDetails(id);
  if (!d) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const { cert } = d;

  let extra: { level?: string; weeks?: number; lessons?: number; contentHours?: number; courses?: { title: string; score: number | null }[] } = {};
  if (d.kind === "course" && cert.courseNum !== null) {
    const course = byNum(cert.courseNum);
    const agg = await prisma.lesson.aggregate({ where: { module: { course: { num: cert.courseNum } } }, _count: true, _sum: { durationSec: true } });
    extra = {
      level: course?.level,
      weeks: course?.weeks,
      lessons: agg._count || undefined,
      contentHours: agg._sum.durationSec ? Math.max(1, Math.round(agg._sum.durationSec / 3600)) : undefined,
    };
  } else {
    const p = CAREER_PATHS.find((x) => x.slug === cert.pathSlug);
    if (p) {
      const own = await prisma.certificate.findMany({ where: { userId: cert.userId, type: "COURSE", courseNum: { in: p.courseNums }, status: "valid" }, select: { courseNum: true, score: true } });
      extra.courses = p.courseNums.map((n) => ({ title: byNum(n).title, score: own.find((c) => c.courseNum === n)?.score ?? null }));
    }
  }

  const bytes = await renderCertificatePdf({
    id: cert.id,
    name: cert.name,
    kind: d.kind,
    title: d.title,
    template: cert.template,
    score: cert.score,
    passPercent: TEST.passPercent,
    distinction: cert.distinction,
    issuedAt: cert.issuedAt,
    verifyUrl: `${COMPANY.academyUrl}/verify?id=${cert.id}`,
    revoked: cert.status !== "valid",
    skills: d.skills,
    ...extra,
    org: {
      brand: COMPANY.brand, tagline: COMPANY.tagline, legalName: COMPANY.legalName, cin: COMPANY.cin,
      address: COMPANY.shortAddress, director: COMPANY.director, site: COMPANY.academyUrl.replace(/^https?:\/\//, ""),
    },
  });

  const safeName = cert.name.replace(/[^A-Za-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "Learner";
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${safeName}-${cert.id}-Techy-Recruit-Academy.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
