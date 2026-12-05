# Visual Lessons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lessons made of bilingual blocks (text, mindmap, flowchart, comic, callout, quick-check) that the site draws itself, a protected student lesson page, an admin editor with live preview, and a bulk content importer with one sample lesson.

**Architecture:** One zod schema (`src/lib/lesson/schema.ts`) defines lesson content; admin save, importer and renderers all go through it. Pure layout helpers turn block data into coordinates; React components render inline SVG/HTML. Content is stored in a new `Lesson.content` JSON column.

**Tech Stack:** Next.js 15 App Router, TypeScript, Tailwind 4, Prisma/PostgreSQL, zod (new), vitest (new, dev only).

**Spec:** `docs/superpowers/specs/2026-12-05-visual-lessons-design.md`

## Global Constraints

- Every learner-facing string is `{ hi: string; en: string }`; both must be non-empty after trim.
- Visuals readable at 360 px width; mindmap switches to vertical tree below 640 px.
- No visual library over ~150 kB gzipped; no images for visuals (inline SVG/HTML only).
- Animation: CSS only, staggered reveal, disabled under `prefers-reduced-motion`.
- Characters: `guru | chintu | priya`; moods: `happy | thinking | surprised | explaining`. Original art only.
- Access: ACTIVE entitlement with `expiryAt > now` for the course, or `isFreePreview` (no login needed).
- Brand colours from existing Tailwind theme (navy, coral) and category tints.
- All copy in the UI Hinglish-first via the existing `T` component.

## Review Focus

1. Lesson with `content = null` (not yet written) → student page shows "Content jald aa raha hai" instead of crashing; admin editor opens with an empty template.
2. Flowchart edge pointing at a node id that does not exist → rejected by schema with message naming the block index and the bad id.
3. Quick-check `correct` outside `options` range → rejected by schema.
4. Entitlement exists but expired, or status not ACTIVE → no access, redirect to course page.
5. Very long labels (60+ chars) in mindmap/flowchart nodes on 360 px → text wraps inside the node, no overflow off-screen.

---

### Task 1: Lesson content schema + test setup

**Files:**
- Create: `src/lib/lesson/schema.ts`, `src/lib/lesson/schema.test.ts`, `vitest.config.ts`
- Modify: `package.json` (add `zod`, dev `vitest`, script `"test": "vitest run"`)

**Interfaces:**
- Produces: `type L = { hi: string; en: string }`; `type Block` (discriminated union on `type`: `text | mindmap | flowchart | comic | callout | quickcheck`, fields exactly as spec §7.1); `type LessonContent = { version: 1; blocks: Block[] }`; `parseLessonContent(input: unknown): { ok: true; content: LessonContent } | { ok: false; errors: string[] }`; `CHARACTERS`, `MOODS` const arrays; `EMPTY_CONTENT: LessonContent`.

- [ ] **Step 1: Write failing tests** `schema.test.ts`:
  - `accepts the sample lesson` → valid object with one of each block type gives `ok: true`.
  - `rejects empty hi or en` → `{hi:"x",en:" "}` gives `ok:false`, error contains `blocks[0]`.
  - `rejects flowchart edge to unknown node` → error contains `blocks[0]` and `"nope"`.
  - `rejects quickcheck correct out of range` → `options` length 2, `correct: 2` → `ok:false`.
  - `limits mindmap to 2-6 branches and 4 children` and `comic to 1-4 panels`.
  - `rejects unknown character` (`"mickey"`).
- [ ] **Step 2:** `npm test` → FAIL (module missing).
- [ ] **Step 3:** Implement with zod; flowchart node-id check via `superRefine`; errors formatted as `blocks[i].path: message`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(lesson): content schema`.

### Task 2: Database field

**Files:** Modify `prisma/schema.prisma` (`Lesson`: add `content Json?`, `importedHash String?`)

- [ ] **Step 1:** Add fields; run `npx prisma validate` → "The schema ... is valid".
- [ ] **Step 2:** Note in README "Develop": run `npm run db:push` after pulling this change.
- [ ] **Step 3:** Commit `feat(db): lesson content column`.

### Task 3: Pure layout + markdown helpers

**Files:**
- Create: `src/lib/lesson/layout.ts`, `src/lib/lesson/markdown.ts`, tests beside each.

**Interfaces:**
- Produces: `flowLevels(nodes, edges): string[][]` (node ids grouped by depth from nodes with no incoming edge; cycles: remaining nodes appended as last level; order within level = node order); `revealOrder(nodes, edges): string[]` (flatten of `flowLevels`); `mindmapAngles(n: number): number[]` (degrees, evenly spread, first at -90); `parseMd(src: string): MdBlock[]` where `MdBlock = {kind:"p"; parts: MdInline[]} | {kind:"ul"; items: MdInline[][]}` and `MdInline = {text: string; bold: boolean}`.

- [ ] **Step 1: Failing tests:** `flowLevels` linear A→B→C gives `[["A"],["B"],["C"]]`; diamond A→B,A→C,B→D,C→D gives `[["A"],["B","C"],["D"]]`; cycle A→B→A gives all ids exactly once. `mindmapAngles(4)` → `[-90,0,90,180]`. `parseMd("Hi **you**\n\n- a\n- b")` → p with bold part, then ul of 2.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat(lesson): layout and markdown helpers`.

### Task 4: Character cast

**Files:** Create `src/components/lesson/Character.tsx`

**Interfaces:** Produces `<Character id={CharacterId} mood={Mood} size?={number} />` → inline SVG, `role="img"`, `aria-label` like "Guru, explaining".

- [ ] **Step 1:** Draw three flat sketch-style characters (shared body shapes, distinct hair/outfit/colour: Guru navy kurta + glasses, Chintu coral hoodie, Priya teal blazer); moods change eyebrows and mouth only.
- [ ] **Step 2:** Check: `npx tsc --noEmit` shows no errors in this file; render all 12 combos on the dev preview page (Task 5) and screenshot them.
- [ ] **Step 3:** Commit `feat(lesson): character cast`.

### Task 5: Block renderers

**Files:**
- Create: `src/components/lesson/LessonBlocks.tsx` (render every `L` with the existing `T` component so both languages are in the HTML and CSS switches them with no flash; inside SVG use `<text className="t-hi">`/`t-en` pairs or `foreignObject`), `src/app/dev/lesson-preview/page.tsx` (renders `content/courses/45/1-1.json` or a fixture; `notFound()` when `NODE_ENV === "production"`; used for screenshots without a database), `src/components/lesson/blocks/{TextBlock,MindmapBlock,FlowchartBlock,ComicBlock,CalloutBlock,QuickCheckBlock}.tsx`, `src/components/lesson/useReveal.ts`
- Modify: `src/app/globals.css` (`.reveal` / `.reveal-in` with stagger via `--i`, reduced-motion override)

**Interfaces:**
- Consumes: `LessonContent`, `Block` (Task 1); `flowLevels`, `revealOrder`, `mindmapAngles`, `parseMd` (Task 3); `Character` (Task 4).
- Produces: `<LessonBlocks content={LessonContent} />`.

- [ ] **Step 1:** Implement each block per spec §7.1. Mindmap: radial SVG ≥ 640 px, vertical tree list below. Flowchart: levels as rows (`down`) or columns (`right`, falls back to `down` below 640 px), HTML boxes + SVG arrows; decision nodes diamond-styled; `animate` uses `useReveal` (IntersectionObserver) + Replay button. Labels wrap (`break-words`, max node width).
- [ ] **Step 2:** Quick-check: select → shows correct/incorrect + `explain`; "Phir try karo" resets.
- [ ] **Step 3:** Verify visually via `/dev/lesson-preview` with the sample content at 360 px and 1280 px (Playwright screenshot), including a 60+ char label (Review Focus 5).
- [ ] **Step 4:** Commit `feat(lesson): block renderers`.

### Task 6: Student lesson page

**Files:**
- Create: `src/lib/lesson/access.ts` + `access.test.ts`, `src/app/learn/[courseSlug]/[lessonId]/page.tsx`, `src/app/learn/[courseSlug]/[lessonId]/actions.ts`, `src/components/lesson/Protected.tsx`
- Modify: `src/app/dashboard/page.tsx` (link each entitled course to its first lesson)

**Interfaces:**
- Produces: `canViewLesson(args: { isFreePreview: boolean; userId: string | null; entitlements: { courseNum: number; status: string; expiryAt: Date }[]; courseNum: number; now: Date }): boolean`; server action `markComplete(formData)` (fields `lessonId`) upserting `Progress.completedAt = now`.

- [ ] **Step 1: Failing tests** for `canViewLesson`: free preview + no user → true; active, future expiry → true; expired → false; status `EXPIRED` → false; other course's entitlement → false; no user, not preview → false.
- [ ] **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Page: load lesson with module+course (by `courseSlug` and id; 404 on mismatch), check access (redirect to `/courses/[slug]`), parse content (null or invalid → "Content jald aa raha hai" card), render inside `Protected` (no select/contextmenu/copy/drag, Ctrl/Cmd+C/S/P blocked, `@media print` hides), prev/next across modules, Mark complete.
- [ ] **Step 4:** `npx tsc --noEmit` and `npx eslint src/app/learn src/lib/lesson src/components/lesson` clean.
- [ ] **Step 5:** Commit `feat(learn): student lesson page`.

### Task 7: Admin content editor + preview

**Files:**
- Create: `src/app/admin/courses/[num]/lessons/[lessonId]/page.tsx`, `.../ContentEditor.tsx` (client), `.../actions.ts`
- Modify: `src/app/admin/courses/[num]/page.tsx` (add "Content" link on each lesson row)

**Interfaces:**
- Consumes: `parseLessonContent`, `EMPTY_CONTENT`, `LessonContent`, `LessonBlocks`.
- Produces: server action `saveLessonContent(formData)` (fields `lessonId`, `json`) → staff only, validates, saves, returns `{ ok: true } | { ok: false; errors: string[] }`, sets `type = "text"`.

- [ ] **Step 1:** Editor: textarea (JSON) left, live preview right (stacks on mobile), parse on every change, errors listed inline, Save disabled while invalid, hi/en preview toggle (sets `data-lang` on the preview wrapper; add matching `[data-lang=en] .t-hi` rules scoped to the wrapper in `globals.css`), "Insert block" buttons that append a template of each type.
- [ ] **Step 2:** Server action re-validates (never trusts client) and requires `STAFF_ROLES`.
- [ ] **Step 3:** Lint + typecheck clean; commit `feat(admin): lesson content editor`.

### Task 8: Content importer + sample lesson

**Files:**
- Create: `scripts/import-content.ts`, `content/courses/45/1-1.json`, `src/lib/lesson/hash.ts` + test
- Modify: `package.json` (`"content:import": "tsx scripts/import-content.ts"`)

**Interfaces:**
- Produces: `contentHash(content: LessonContent): string` (sha256 of stable JSON); file format `{ "title": string, "content": LessonContent }`, path `content/courses/<num>/<moduleOrder>-<lessonOrder>.json` (1-based).

- [ ] **Step 1: Failing test:** `contentHash` equal for same content with keys in different order; differs when a label changes.
- [ ] **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Script: validate all files first (abort on any error, listing file + errors); per file find course → module by order → lesson by order (create lesson if missing); write when lesson has no content, or `importedHash` equals hash of current DB content (unchanged since import), or `--force`; else print "skipped (edited in admin)". Set `importedHash` to new hash. `--dry-run` prints actions only.
- [ ] **Step 4:** Write sample lesson for course 45, module 1 ("Profile optimization"), lesson 1 "Recruiter aapki profile kaise dhoondhta hai": text, mindmap (profile sections), comic (Chintu asks, Guru explains), animated flowchart (recruiter search → shortlist → message), callout tip, 2 quick-checks. Validate via `npm run content:import -- --dry-run` without DB access errors in validation phase (validation runs before DB connect).
- [ ] **Step 5:** Commit `feat(content): importer and sample lesson`.

### Task 9: Verify and ship

- [ ] Run `npm test`, `npx tsc --noEmit`, `npx eslint` (no new errors vs main).
- [ ] Screenshot preview of the sample lesson at 360 px and 1280 px, hi and en.
- [ ] Push branch, open PR listing post-merge steps: `npm run db:push`, then `npm run content:import`.
