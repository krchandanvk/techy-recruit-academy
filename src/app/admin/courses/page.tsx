import type { Metadata } from "next";
import Link from "next/link";
import type { CourseStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { PHASE1_NUMS } from "@/data/courses";
import { ADMIN_NAV, STATUS_STYLE } from "../nav";

export const metadata: Metadata = { title: "Courses | Admin", robots: { index: false } };


export default async function AdminCourses({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; category?: string; q?: string }>;
}) {
  const user = await requireRole(STAFF_ROLES, "/admin/courses");
  const { status, category, q } = await searchParams;
  const validStatus = ["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status ?? "") ? (status as CourseStatus) : undefined;

  const [categories, courses] = await Promise.all([
    prisma.category.findMany({ orderBy: { order: "asc" } }),
    prisma.course.findMany({
      where: {
        status: validStatus,
        categoryId: category || undefined,
        title: q ? { contains: q, mode: "insensitive" } : undefined,
      },
      orderBy: { num: "asc" },
      include: { category: true, modules: { select: { _count: { select: { lessons: true } } } } },
    }),
  ]);

  const input = "min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm";
  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/courses" title="Courses"
      extraLink={{ href: "/dashboard", label: "Student view" }}>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Course dhundho" className={`${input} w-56`} />
        <select name="status" defaultValue={validStatus ?? ""} className={input}>
          <option value="">Sab status</option>
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="ARCHIVED">Archived</option>
        </select>
        <select name="category" defaultValue={category ?? ""} className={input}>
          <option value="">Sab categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button className="min-h-11 rounded-xl bg-navy px-4 text-sm font-semibold text-white">Filter</button>
      </form>

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs text-ink-3">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Course</th>
              <th className="p-3">Category</th>
              <th className="p-3">Modules</th>
              <th className="p-3">Lessons</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => {
              const lessons = c.modules.reduce((n, m) => n + m._count.lessons, 0);
              return (
                <tr key={c.id} className="border-t border-slate-100">
                  <td className="p-3 text-ink-3">{c.num}</td>
                  <td className="p-3">
                    <Link href={`/admin/courses/${c.num}`} className="font-semibold text-navy hover:text-coral-text">{c.title}</Link>
                    {PHASE1_NUMS.includes(c.num) && (
                      <span className="ml-2 rounded-full bg-coral-tint px-2 py-0.5 text-[11px] font-bold text-coral-text">Phase 1</span>
                    )}
                  </td>
                  <td className="p-3 text-ink-2">{c.category.name}</td>
                  <td className="p-3">{c.modules.length}</td>
                  <td className="p-3">{lessons}</td>
                  <td className="p-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[c.status]}`}>{c.status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {courses.length === 0 && <p className="p-5 text-sm text-ink-2">Is filter mein koi course nahi.</p>}
      </div>
    </AppShell>
  );
}
