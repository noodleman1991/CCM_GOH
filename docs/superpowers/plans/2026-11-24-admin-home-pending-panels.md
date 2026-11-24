# Admin home: drafts and submissions side by side, implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put the team's drafts and members' submissions in two side-by-side panels on the admin home. Each shows totals, a split, counts per type, and the items themselves.

**Architecture:**
- Pure summary functions in `payload/components/unpublished.ts` (drafts) and a new `payload/components/pending-review.ts` (submissions).
- A presentational server component `payload/components/pending-panels.tsx`.
- `editor-dashboard.tsx` only fetches, then renders the panels.

**Tech Stack:** Payload 3.88 admin (`beforeDashboard` server component), Next 16, vitest with `react-dom/server` rendering.

**Spec:** `docs/superpowers/specs/2026-11-24-admin-home-pending-panels-design.md`

## Global Constraints

- Admin components import pure modules or `next/link` only. Nothing may reach `lib/content` or `next/headers` (payload-admin-client-import-gotcha).
- Use existing styles: `.ccm-card`, `--ccm-*` tokens, and amber #FEF3C7 / #78350F for an overdue age. No new look.
- Plain editor words. No "status", "moderation" or "collection" in visible copy; "moderation page" is the page's name and is allowed.
- Commit only this plan's files: teammates share the tree. No AI attribution in commits (CLAUDE.md). Never push.
- An overdue submission is one waiting `>= 7` days (`REVIEW_OVERDUE_DAYS = 7`). Drafts have no age warning.

## Review Focus

- A submission whose title is a locale map (`{ en: "", ar: "…" }`) must show the Arabic title, not "Untitled". `reviewRows` test.
- A type with 0 items shows "0" as plain text, not a link to an empty list. Panel render test.
- Exactly 1 item reads "1 draft" / "1 submission", not "1 drafts". Panel render test.
- Narrow admin (one column) must not overflow. The grid uses `minmax(min(20rem, 100%), 1fr)`; check it rendered at 375px.
- When a read fails, the panel shows its empty state instead of crashing the admin home. The dashboard keeps the per-read `.catch` fallbacks.

---

### Task 1: Drafts summary

**Files:**
- Modify: `payload/components/unpublished.ts`. Add `plural` to each `UNPUBLISHED_KINDS` entry ("Pages", "Projects", "Project pages", "Reader documents"). Add `draftsSummary`. Remove `unpublishedSummary`, because drafts are now read in full.
- Test: `lib/__tests__/unpublished.test.ts`. Replace the `unpublishedSummary` cases.

**Interfaces:**
- Produces:
  ```ts
  export type DraftsSummary = {
    total: number; neverPublished: number; changesNotLive: number;
    byKind: Array<{ kind: UnpublishedKind; label: string; count: number; href: string | null }>;
    rows: UnpublishedRow[]; // newest first, at most n
  };
  export function draftsSummary(lists: ReadonlyArray<{ kind: UnpublishedKind; rows: UnpublishedRow[] }>, n: number): DraftsSummary;
  ```
  `href` is `/admin/collections/<kind>?where[_status][equals]=draft` when `count > 0`, otherwise `null`. `byKind` follows `UNPUBLISHED_KINDS` order.

- [ ] **Step 1: Write the failing tests**
  - "counts every draft and splits never published from changes not live": 3 page rows (2 `neverPublished`) and 1 project row (not `neverPublished`) → `total 4, neverPublished 2, changesNotLive 2`.
  - "counts each kind and links to its drafts": `byKind` pages → `{ label: "Pages", count: 3, href: "/admin/collections/pages?where[_status][equals]=draft" }`; projectPages → `{ count: 0, href: null }`; 4 entries in `UNPUBLISHED_KINDS` order.
  - "lists the newest n": with n=2 → the two latest `updatedAt`, newest first.
- [ ] **Step 2:** Run `pnpm vitest run lib/__tests__/unpublished.test.ts`. Expected: FAIL, `draftsSummary` is not exported.
- [ ] **Step 3:** Implement `draftsSummary`, reusing `newestUnpublished`. Remove `unpublishedSummary` and its tests.
- [ ] **Step 4:** Run `pnpm vitest run lib/__tests__/unpublished.test.ts`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat(admin): count drafts by kind and by never published vs changes not live`.

### Task 2: Submissions summary

**Files:**
- Create: `payload/components/pending-review.ts`
- Test: `lib/__tests__/pending-review.test.ts`

**Interfaces:**
- Consumes: `type ModeratedCollection` from `@/payload/moderation/workflows`, which is pure.
- Produces:
  ```ts
  export const REVIEW_OVERDUE_DAYS = 7;
  export const REVIEW_KINDS: Record<ModeratedCollection, { kind: string; plural: string }>;
  // caseStudies: Case study / Case studies; events: Event / Events;
  // livedExperiences: Lived experience / Lived experiences; researchOutputs: Research output / Research outputs
  export type ReviewRow = { kind: string; label: string; href: string; sentAt: string; waitingDays: number; overdue: boolean };
  export function reviewRows(docs: Array<Record<string, unknown>>, collection: ModeratedCollection, now: number): ReviewRow[];
  export type ReviewSummary = {
    total: number; sentBack: number;
    byType: Array<{ collection: ModeratedCollection; label: string; count: number; href: string | null }>;
    rows: ReviewRow[]; // oldest first, at most n
  };
  export function reviewSummary(lists: ReadonlyArray<{ collection: ModeratedCollection; pending: number; revision: number; rows: ReviewRow[] }>, n: number): ReviewSummary;
  ```
  - `sentAt` is `createdAt`. `waitingDays` is `Math.floor((now - Date.parse(createdAt)) / 86_400_000)`. `overdue` is `waitingDays >= REVIEW_OVERDUE_DAYS`.
  - The label is the title, or a locale map's `en` and then its first non-empty value, or else "Untitled submission".
  - `href` is `/admin/collections/<c>/<id>`. The `byType` href is `/admin/collections/<c>?where[moderationStatus][equals]=pending` when `count > 0`.

- [ ] **Step 1: Write the failing tests**
  - "says how long each submission has waited": a `createdAt` 9 days before `now` → `waitingDays 9, overdue true`; 6 days → `overdue false`; exactly 7 → `overdue true`.
  - "names a submission in whatever language it was sent in": `title: { en: "", ar: "قصة" }` → "قصة"; `title: "Heat and sleep"` → as is; no title → "Untitled submission".
  - "totals pending and sent back, per type": lists caseStudies `{pending 2, revision 1}` and events `{pending 0, revision 2}` → `total 2, sentBack 3`. events `byType` gives `{ count: 0, href: null }`.
  - "lists the longest-waiting first": rows from two types, n=2 → the two oldest `sentAt`, oldest first.
- [ ] **Step 2:** Run `pnpm vitest run lib/__tests__/pending-review.test.ts`. Expected: FAIL, the module is not found.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run the same command. Expected: PASS.
- [ ] **Step 5:** Commit: `feat(admin): summarise submissions waiting for review, longest-waiting first`.

### Task 3: The two panels, wired into the admin home

**Files:**
- Create: `payload/components/ago.ts`. Move `ago(iso, now = Date.now())` out of `editor-dashboard.tsx` so it stays pure.
- Create: `payload/components/pending-panels.tsx`: `export function PendingPanels({ drafts, review }: { drafts: DraftsSummary; review: ReviewSummary })`, no hooks and no `"use client"`.
- Modify: `payload/components/editor-dashboard.tsx`.
  - Read drafts with `pagination: false`.
  - Read pending rows per type: `where moderationStatus = pending`, `select { title, createdAt }`, `sort "createdAt"`, `limit 5`, `locale "all"`, `depth 0`, `overrideAccess`, with `.catch` to empty.
  - Render `<PendingPanels>` in place of the "Not published yet" card and the "waiting for review" card.
  - Drop the "Waiting for review (n)" shortcut.
- Modify: `app/(payload)/custom.scss`. Add `.ccm-pending { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr)); gap: 1rem; margin-bottom: 1.5rem; } .ccm-pending > .ccm-card { margin-bottom: 0; }`.
- Test: `lib/__tests__/pending-panels.test.tsx`, rendered with `renderToStaticMarkup`.

**Copy (exact):**
- Drafts heading "Drafts". Line under it: "Saved but not published: visitors don't see these until someone opens one and presses Publish."
- Drafts totals: "**N drafts** · X never published · Y with changes not live".
- Drafts empty state: "Nothing waiting to be published. Visitors see the newest version of every page, project and reader document."
- Draft row: `<kind> · <title> — not live yet | changes not live, saved <ago>`. When there are more drafts than rows: "The 5 most recent of N."
- Review heading "Waiting for review". Line under it: "Sent in by members. Approve each one, send it back for changes, or reject it."
- Review totals: "**N submissions** · Z sent back to members".
- Review empty state: "Nothing waiting for review. New submissions from members appear here."
- Review row: `<kind> · <title> — sent in <ago>`. An overdue age is wrapped in the amber pill.
- Review footer: "Open the moderation page →" (href `/en/moderation`).

- [ ] **Step 1: Write the failing tests**
  - "puts drafts and submissions side by side": the markup has `class="ccm-pending"` containing both "Drafts" and "Waiting for review".
  - "gives each panel its totals and per-type counts": "6 drafts", "2 never published", "4 with changes not live", and a link `href="/admin/collections/pages?where[_status][equals]=draft"` with "Pages 3". "Project pages 0" is not inside an `<a>`. The review side has "7 submissions" and "3 sent back to members".
  - "says 1 draft and 1 submission": the singular forms.
  - "marks a submission waiting a week or more": an overdue row's age carries `#78350F`; a 2-day row does not.
  - "reads as good news when nothing is pending": the two empty-state lines.
- [ ] **Step 2:** Run `pnpm vitest run lib/__tests__/pending-panels.test.tsx`. Expected: FAIL, the module is not found.
- [ ] **Step 3:** Implement the panels, the scss, the `ago` move, and the dashboard wiring.
- [ ] **Step 4:** Run `pnpm vitest run lib/__tests__/pending-panels.test.tsx lib/__tests__/unpublished.test.ts lib/__tests__/pending-review.test.ts`. Expected: PASS. Then `pnpm eslint` on the changed files: clean. Then a scoped tsc through `.superpowers/checks/tsconfig.json`: 0 errors.
- [ ] **Step 5:** Run `curl /admin` on the running dev server. Expected: 200, "Dashboard - Payload". Take a signed-in screenshot at 1280 and 375 if Claude in Chrome can open localhost; otherwise it's owed.
- [ ] **Step 6:** Commit: `feat(admin): drafts and submissions side by side on the admin home`.
