# Visual Lessons: Design

Date: 2026-12-05 · Owner: Chandan (Techy Recruit Academy) · Status: awaiting approval

## 1. Intent and why

Techy Recruit Academy's courses are text-based (no video hosting). Chandan wants every lesson to explain concepts visually, through **mindmaps, flowcharts, sketch/cartoon panels and light animation**, so that learners (freshers, students, jobseekers) understand quickly and remember for a long time. This is the "one common teaching method" the academy is built on, so the visuals must look and behave the same across all 57 courses, in both Hinglish and English.

Claude generates the lesson content and visuals; the academy team reviews and publishes them in the admin panel (decision: option A).

## 2. Goals

- A lesson becomes an ordered list of **blocks**: text, mindmap, flowchart, comic, callout, quick-check MCQ.
- Visuals are **drawn by the site from data**. Content authors write *what* to show, never how it looks.
- Every piece of learner-facing text in every block has a Hinglish and an English version, and follows the site's existing language switch (`tra-lang`).
- Flowcharts (and mindmap branches) can **animate**: nodes appear one by one, with a replay button.
- A fixed, original **character cast** for comic panels, reused in every course.
- A **student lesson page** that only learners with an active entitlement for that course can open, with the existing content-protection rules (no copy, download or save).
- In the admin course builder: edit a lesson's blocks and see a **live preview**.
- A way to load Claude-generated content into the database in bulk.

## 3. Non-goals (this project)

- Writing content for all 57 courses. This project builds the system plus **one complete sample lesson** (course #45 LinkedIn Profile & Personal Branding, module 1, lesson 1) to prove it end to end. Content generation for the phase 1 courses is the next project.
- Video, audio, or an in-app AI generator.
- A drag-and-drop visual editor. Admin edits block data in a form/JSON panel with a live preview.
- Certificate tests (separate `Question`/`TestAttempt` system). Quick-check MCQs inside lessons are practice only and are not scored for certificates.
- Progress tracking UI beyond marking a lesson complete.

## 4. Anti-goals (failure even if it works)

- Visuals that look different from course to course, or like random clip-art.
- Slow lesson pages on a mid-range Android phone over 4G (target: lesson interactive in under 3 s; no visual library over ~150 kB gzipped loaded on pages that don't use it).
- Lesson text or visuals easy to copy, download or screenshot-scrape in bulk (best effort; screenshots cannot be fully prevented).
- Any visual that uses a copyrighted character or brand mascot. Characters are original.
- Content that only works in one language.

## 5. Constraints (from the existing project)

- Stack: Next.js 15 App Router, TypeScript, Tailwind 4, Prisma + PostgreSQL (Supabase), deployed on Vercel. Build on these.
- `Lesson` today has title, order, type (`video | text | quiz | task`), video IDs, duration, free-preview flag. **There is no lesson body field and no student lesson page yet.**
- Access is via `Entitlement` (userId, courseNum, startAt, expiryAt, status ACTIVE).
- Language switch: `html[data-lang]`, `T` component with `hi`/`en` props, `tra-lang` cookie/localStorage.
- Brand colours already exist (navy, coral, category tints in `src/data/courses.ts`). Visuals use them.
- Students are mostly on mobile. Every visual must be readable at 360 px wide.

## 6. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **1 (picked)** | **Structured blocks (JSON) rendered by our own components** | One consistent look, bilingual text inside visuals, editable without a designer, animation and protection are easy. Costs one phase of renderer work up front. |
| 2 | A separate SVG/image file generated per lesson | Each visual can be unique, but the look drifts lesson to lesson, editing is hard, and every visual must be duplicated per language. |
| 3 | Pre-rendered PNG images uploaded | Simplest viewer, but no animation, text baked into images (no translation), and images are easy to download, which breaks the protection rule. |

Chandan picked approach 1 on 2026-12-05.

## 7. Design

### 7.1 Data

- Add `content Json?` to `Lesson`, holding `{ version: 1, blocks: Block[] }`.
- Use `type = "text"` for visual lessons (the "Reading" label in admin). The video fields stay as they are.
- Every learner-facing string is `L = { hi: string; en: string }`.

Block types (version 1):

| Block | Data | Renders as |
|---|---|---|
| `text` | `body: L` (short markdown subset: paragraphs, **bold**, lists) | Reading text |
| `mindmap` | `center: L`, `branches: { label: L; children?: L[] }[]` (2–6 branches, ≤ 4 children each) | Centre node with coloured branches; on mobile it becomes a vertical tree |
| `flowchart` | `nodes: { id; label: L; kind?: "start" \| "step" \| "decision" \| "end" }[]`, `edges: { from; to; label?: L }[]`, `direction: "down" \| "right"`, `animate: boolean` | Boxes and arrows; when `animate`, nodes reveal in order with a Replay button |
| `comic` | `panels: { character: CharacterId; mood: Mood; say: L }[]` (1–4 panels) | Comic strip with speech bubbles |
| `callout` | `kind: "tip" \| "example" \| "warning" \| "remember"`, `body: L` | Coloured box with an icon |
| `quickcheck` | `question: L`, `options: L[]` (2–4), `correct: number`, `explain: L` | MCQ with instant feedback, not scored |

A single schema module (zod, new dependency) validates blocks. The admin save, the bulk import and the renderer all use it. Invalid content is rejected with a readable error that says which block and field is wrong.

### 7.2 Character cast

Three original characters, drawn once as SVG in a simple flat sketch style using brand colours:

- **Guru**: an experienced mentor who explains.
- **Chintu**: a curious fresher who asks the questions learners have.
- **Priya**: a working professional who gives real-job examples.

Each has four moods: `happy`, `thinking`, `surprised`, `explaining`. Names and look are a proposal; Chandan can rename them before the art is final.

### 7.3 Animation

CSS-only reveal (opacity + small translate, staggered per node), triggered when the block scrolls into view. It honours `prefers-reduced-motion` (no animation, everything shown at once). No video, no heavy animation library.

### 7.4 Student lesson page

- Route: `/learn/[courseSlug]/[lessonId]`.
- Server-side check: logged in, plus an ACTIVE entitlement for that course whose `expiryAt` is in the future, or the lesson is a free preview (free-preview lessons open without login, as a sales sample). Otherwise redirect to the course page.
- Layout: course and module title, lesson blocks in order, Previous / Next lesson, and a "Mark complete" button that upserts `Progress.completedAt`.
- Protection: `user-select: none`, context menu and copy/drag/print shortcuts blocked on lesson content, a CSS print rule that hides the content, and visuals rendered as inline SVG/HTML (not downloadable image files). The existing self-study notes feature is out of scope here.
- The dashboard links each entitled course to its first lesson.

### 7.5 Admin

- In the course builder, each Reading lesson gets an **Edit content** page with a JSON editor (textarea with validation errors shown inline) on one side and the live student preview on the other, with an hi/en toggle for the preview.
- Save is blocked if validation fails.

### 7.6 Bulk import of Claude-generated content

- Content lives in the repo at `content/courses/<num>/<module-order>-<lesson-order>.json`, one file per lesson, with the lesson title and blocks. This makes generated content reviewable in pull requests.
- `npm run content:import` validates every file and creates or updates lessons in the database. It does **not** overwrite a lesson whose content was edited in admin after the last import unless run with `--force`. (Builder: track this with an `importedAt` timestamp, or a hash of the imported content.)

## 8. What is left to the builder

- Rendering technique for mindmap and flowchart layout (hand-rolled SVG layout or a small library), within the size budget in §4 and the look rules above.
- Exact markdown subset parser.
- Character SVG art details, within §7.2.
- File and component structure.

## 9. Calls Claude made (for Chandan to check)

- One sample lesson (course #45) proves the system; generating all course content is a separate next step.
- Admin editing is a JSON panel with live preview, not drag-and-drop.
- Lesson quick-checks are practice only and don't count towards certificates.
- Character names Guru, Chintu and Priya are placeholders.
- Free-preview lessons open without login, so they work as a sample on the public course page.
- Animation is light CSS reveal only, and turns off for users who ask their phone for reduced motion.
