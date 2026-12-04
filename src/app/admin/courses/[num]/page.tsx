import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireRole, STAFF_ROLES, MANAGER_ROLES } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { ADMIN_NAV, STATUS_STYLE } from "../../nav";
import { SubmitButton } from "@/components/SubmitButton";
import { readCourseContent } from "@/lib/content-import";
import {
  setCourseStatus, addModule, renameModule, deleteModule, moveItem, addLesson, updateLesson, deleteLesson, importContent,
} from "./actions";

export const metadata: Metadata = { title: "Course builder | Admin", robots: { index: false } };

const field = "min-h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-navy";
const smallBtn = "min-h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-navy disabled:opacity-40";
const TYPE_LABEL: Record<string, string> = { text: "Reading", task: "Task / project", video: "Video (baad mein)" };

function MoveButtons({ kind, id, first, last }: { kind: "module" | "lesson"; id: string; first: boolean; last: boolean }) {
  return (
    <form action={moveItem} className="flex gap-1">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
      <SubmitButton name="dir" value="up" disabled={first} className={smallBtn} aria-label="Upar le jao">↑</SubmitButton>
      <SubmitButton name="dir" value="down" disabled={last} className={smallBtn} aria-label="Neeche le jao">↓</SubmitButton>
    </form>
  );
}

function LessonFields({ l }: { l?: { title: string; type: string; durationSec: number | null; isFreePreview: boolean } }) {
  return (
    <div className="grid gap-2 sm:grid-cols-6">
      <input name="title" required defaultValue={l?.title} placeholder="Lesson ka title" className={`${field} sm:col-span-3`} aria-label="Lesson title" />
      <select name="type" defaultValue={l?.type ?? "text"} className={`${field} sm:col-span-2`} aria-label="Lesson type">
        {Object.entries(TYPE_LABEL).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
      <input name="minutes" type="number" min="0" step="0.5" defaultValue={l?.durationSec ? l.durationSec / 60 : ""} placeholder="Min" className={field} aria-label="Duration in minutes" />
      <label className="flex items-center gap-2 text-xs sm:col-span-2">
        <input type="checkbox" name="isFreePreview" defaultChecked={l?.isFreePreview} className="h-4 w-4" /> Free preview
      </label>
    </div>
  );
}

export default async function CourseBuilder({ params, searchParams }: { params: Promise<{ num: string }>; searchParams: Promise<{ import?: string }> }) {
  const { num: numStr } = await params;
  const { import: importMsg } = await searchParams;
  const num = Number.parseInt(numStr, 10);
  const user = await requireRole(STAFF_ROLES, `/admin/courses/${numStr}`);
  if (!Number.isFinite(num)) notFound();

  const course = await prisma.course.findUnique({
    where: { num },
    include: { category: true, modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" } } } } },
  });
  if (!course) notFound();
  const canPublish = MANAGER_ROLES.includes(user.role);
  let repoLessons = 0;
  let repoError: string | null = null;
  try { repoLessons = readCourseContent(num)?.length ?? 0; } catch (e) { repoError = e instanceof Error ? e.message : "content file padhne mein dikkat"; }
  const totalLessons = course.modules.reduce((n, m) => n + m.lessons.length, 0);
  const totalMin = Math.round(course.modules.flatMap((m) => m.lessons).reduce((n, l) => n + (l.durationSec ?? 0), 0) / 60);

  return (
    <AppShell user={user} nav={ADMIN_NAV} active="/admin/courses" title="Course builder"
      extraLink={{ href: "/dashboard", label: "Student view" }}>
      <Link href="/admin/courses" className="text-sm font-semibold text-coral-text">← Saare courses</Link>

      <section className="card mt-3 flex flex-wrap items-start justify-between gap-4 p-5">
        <div>
          <p className="text-xs font-semibold text-ink-3">#{course.num} · {course.category.name} · {course.level} · {course.weeks} weeks</p>
          <h2 className="mt-1 font-display text-2xl font-bold">{course.title}</h2>
          <p className="mt-1 text-sm text-ink-2">
            {course.modules.length} modules · {totalLessons} lessons · {totalMin} min
          </p>
          <Link href={`/courses/${course.slug}`} className="mt-2 inline-block text-sm text-coral-text underline">Public page dekho</Link>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLE[course.status]}`}>{course.status}</span>
          {canPublish ? (
            <form action={setCourseStatus} className="flex gap-2">
              <input type="hidden" name="num" value={course.num} />
              {course.status !== "PUBLISHED" && (
                <SubmitButton name="status" value="PUBLISHED" disabled={totalLessons === 0}
                  title={totalLessons === 0 ? "Pehle lessons jodo" : undefined}
                  className="min-h-10 rounded-xl bg-coral-dark px-4 text-sm font-bold text-white disabled:opacity-50">
                  Publish
                </SubmitButton>
              )}
              {course.status !== "DRAFT" && (
                <SubmitButton name="status" value="DRAFT" className="min-h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold">Draft karo</SubmitButton>
              )}
              {course.status !== "ARCHIVED" && (
                <SubmitButton name="status" value="ARCHIVED" className="min-h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-ink-3">Archive</SubmitButton>
              )}
            </form>
          ) : (
            <p className="text-xs text-ink-3">Publish sirf Admin kar sakta hai.</p>
          )}
        </div>
      </section>

      {importMsg && (
        <p role={importMsg.startsWith("ok:") ? "status" : "alert"} className={`mt-4 rounded-xl px-4 py-3 text-sm ${importMsg.startsWith("ok:") ? "bg-[#DCFCE7] text-[#166534]" : "bg-coral-tint text-coral-text"}`}>
          {importMsg.startsWith("ok:") ? `Import ho gaya: ${importMsg.slice(3)}.` : `Import nahi hua: ${importMsg.slice(4)}`}
        </p>
      )}
      {(repoLessons > 0 || repoError) && canPublish && (
        <section className="card mt-4 flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="text-sm">
            <p className="font-semibold">Repo mein is course ke {repoLessons} lesson drafts hain</p>
            <p className="text-ink-3">{repoError ?? "Import karne pe wahi lessons update honge (module + order se match), naye ban jayenge, aur unke sawaal badal jayenge. Admin editor mein kiye badlaav us lesson pe overwrite ho jayenge."}</p>
          </div>
          {!repoError && (
            <form action={importContent}>
              <input type="hidden" name="num" value={course.num} />
              <SubmitButton className="min-h-11 rounded-xl bg-navy px-5 text-sm font-bold text-white">Repo se content import karo</SubmitButton>
            </form>
          )}
        </section>
      )}

      <div className="mt-6 space-y-4">
        {course.modules.map((m, mi) => (
          <section key={m.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{mi + 1}</span>
              <form action={renameModule} className="flex min-w-0 flex-1 gap-2">
                <input type="hidden" name="moduleId" value={m.id} />
                <input name="title" defaultValue={m.title} className={`${field} font-semibold`} aria-label="Module title" />
                <SubmitButton className={smallBtn}>Save</SubmitButton>
              </form>
              <MoveButtons kind="module" id={m.id} first={mi === 0} last={mi === course.modules.length - 1} />
              {m.lessons.length === 0 && (
                <form action={deleteModule}>
                  <input type="hidden" name="moduleId" value={m.id} />
                  <SubmitButton className={`${smallBtn} text-coral-text`}>Delete</SubmitButton>
                </form>
              )}
            </div>

            <ol className="mt-4 space-y-2">
              {m.lessons.map((l, li) => (
                <li key={l.id} className="rounded-xl border border-slate-100 bg-page">
                  <details>
                    <summary className="flex cursor-pointer flex-wrap items-center gap-2 px-3 py-2 text-sm">
                      <span className="text-ink-3">{mi + 1}.{li + 1}</span>
                      <span className="font-semibold">{l.title}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-ink-2">{TYPE_LABEL[l.type] ?? l.type}</span>
                      {l.durationSec ? <span className="text-xs text-ink-3">{Math.round(l.durationSec / 60)} min</span> : null}
                      {l.isFreePreview && <span className="rounded-full bg-coral-tint px-2 py-0.5 text-[11px] text-coral-text">Free preview</span>}
                      {!l.bodyHi && <span className="text-[11px] text-[#92400E]">Content baaki</span>}
                      {l.bodyHi && !l.bodyEn && <span className="text-[11px] text-ink-3">English baaki</span>}
                    </summary>
                    <div className="border-t border-slate-200 p-3">
                      <Link href={`/admin/courses/${course.num}/lessons/${l.id}`} className="mb-3 inline-flex min-h-9 items-center rounded-lg bg-coral-dark px-3 text-xs font-bold text-white no-underline">
                        Content aur sawaal likho →
                      </Link>
                      <form action={updateLesson} className="space-y-2">
                        <input type="hidden" name="lessonId" value={l.id} />
                        <LessonFields l={l} />
                        <SubmitButton className="min-h-9 rounded-lg bg-navy px-3 text-xs font-semibold text-white">Lesson save karo</SubmitButton>
                      </form>
                      <div className="mt-2 flex gap-2">
                        <MoveButtons kind="lesson" id={l.id} first={li === 0} last={li === m.lessons.length - 1} />
                        <form action={deleteLesson}>
                          <input type="hidden" name="lessonId" value={l.id} />
                          <SubmitButton className={`${smallBtn} text-coral-text`}>Delete</SubmitButton>
                        </form>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ol>

            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-coral-text">+ Lesson jodo</summary>
              <form action={addLesson} className="mt-2 space-y-2 rounded-xl border border-dashed border-slate-300 p-3">
                <input type="hidden" name="moduleId" value={m.id} />
                <LessonFields />
                <SubmitButton className="min-h-9 rounded-lg bg-coral-dark px-3 text-xs font-bold text-white">Lesson add karo</SubmitButton>
              </form>
            </details>
          </section>
        ))}

        <form action={addModule} className="card flex flex-wrap gap-2 p-5">
          <input type="hidden" name="num" value={course.num} />
          <input name="title" required placeholder="Naye module ka naam" className={`${field} flex-1`} aria-label="New module title" />
          <SubmitButton className="min-h-10 rounded-xl bg-navy px-4 text-sm font-semibold text-white">+ Module jodo</SubmitButton>
        </form>
      </div>
    </AppShell>
  );
}
