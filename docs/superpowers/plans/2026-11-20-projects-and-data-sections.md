# Projects, sub-pages and data sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Editors who aren't technical can create project pages with sub-pages, site sub-pages, and pages built from data tables, charts, key figures, picture layouts, text and report sections, and review them in a clearer admin.

**Architecture:** New Payload blocks join the shared section library. The front-end adapters in `lib/content/internal/payload/blocks.ts` map them to `_type`s rendered through `components/blocks/registry.tsx`. Projects become a drafts collection with sections, plus a `projectPages` collection joined to it, served by one `/projects/[slug]/[[...page]]` route with a project frame. Reader documents generalize the reader. The admin gets nav groups, a Create home and tabbed forms (unnamed tabs: no data moves).

**Tech Stack:** Next 16.3 (App Router), Payload 3.88 (Postgres, lexical), next-intl, Tailwind, vitest, local Postgres `:5433`.

**Spec:** `docs/superpowers/specs/2026-11-20-projects-and-data-sections-design.md`

## Global Constraints

- Never give two usages of one block slug custom `dbName`s. Clone fields per list (`cloneFieldList`, done by `sectionsField`). Declare new lists after old ones.
- Long table names use `withShortEnumNames`. After `migrate:create`, check that no identifier in the migration exceeds 63 characters.
- Field `access` functions return booleans only.
- No field named `status` on a drafts collection (projects' lifecycle becomes `stage`).
- Admin client components import pure modules only: never `lib/content/**`, `next/headers`, `@/lib/prisma`, `server-only`. `curl -s -o /dev/null -w '%{http_code}' localhost:3001/admin/login` must be `200` after every admin change.
- Reads: `select` + depth ≤ 2 for records with sections. Published reads filter `_status: published` (via `query`/`queryPreviewable`, which already do).
- Copy: plain words, no developer terms. Messages in `messages/{en,es,fr,ar}.json`.
- UI: mobile-first, logical properties (`ms-/me-/ps-/pe-/start/end`), `min-h-11` controls, existing tokens (`heading()`, `SectionContainer`, `ccm-*`).
- Migrations: `pnpm payload migrate:create <name>` then `pnpm payload migrate` against local Postgres (`.env.local`). Additive only. Never push.
- Commits: stage this plan's paths only (another session's PostHog edits are in the tree). For the two shared files, stage only our hunks (`git diff` → filtered patch → `git apply --cached`). No AI attribution lines (CLAUDE.md).

## Review Focus

1. **Messy pastes** (blank lines, trailing tabs, ragged rows, a header-only paste, `1,204` / `72%` / `−3.5` / `n/a`) must render a sane table, never crash. Test: `parseTable` ragged/blank/header-only cases (Task 1).
2. **A project page whose project is unpublished or deleted** must 404, not render a half-frame. Test: `findProjectPage` returns null when the parent project isn't published (Task 9).
3. **Two projects using the same sub-page address** ("methods") must both work, and one project can't have it twice. Test: the uniqueness validator scopes to the project (Task 7).
4. **Arabic pages** with tables, figures and charts: numbers formatted for `ar` and no mirrored chart SVG. Test: `formatCell("1204","ar")` uses Arabic-locale digits; the chart frame keeps `dir="ltr"` (Tasks 1, 4).
5. **A legacy reader link** (`/reader/<chapter>`) must still open the Global Agenda chapter after reader documents exist. Test: `resolveReaderPath(["introduction"])` returns `{doc: "global-agenda", chapter: "introduction"}` (Task 14).

---

## Slice 1 — Data & picture sections

### Task 1: Pure table and figure parsing

**Files:**
- Create: `lib/data/table.ts`, `lib/data/figures.ts`
- Test: `lib/__tests__/data-table-parse.test.ts`, `lib/__tests__/key-figures-parse.test.ts`

**Interfaces — produces:**
- `parseTable(raw: string): TableData`, where `TableData = { header: string[]; rows: string[][]; numeric: boolean[] }`.
  - TSV if any tab, else CSV with quotes.
  - Trims, drops blank lines, pads ragged rows to the widest.
  - `numeric[c]` is true when every non-empty body cell in column `c` parses as a number.
- `parseNumber(cell: string): number | null` — accepts `1,204`, `72%`, `-3.5`, `−3.5` (U+2212), `$1.2`; returns null for `n/a`, `—`, ``.
- `formatCell(cell: string, numeric: boolean, locale: string): string` — numeric cells are re-formatted with `Intl.NumberFormat(locale)`, keeping prefix and suffix (`%`, `$`). Others are returned as-is.
- `highlightIndex(table: TableData, highlight: string | null): { column: number | null; row: number | null }` — `highlight` is `"column:<header text>"` or `"row:<first cell text>"`.
- `parseFigure(value: string): { prefix: string; number: number | null; decimals: number; suffix: string }`
- `formatFigure(f: ReturnType<typeof parseFigure>, n: number, locale: string): string`

- [ ] **Step 1: Write failing tests**

```ts
expect(parseTable("Region\tShare\nSSA\t72%\nLAC\t64%")).toEqual({ header: ["Region","Share"], rows: [["SSA","72%"],["LAC","64%"]], numeric: [false,true] });
expect(parseTable('a,b\n"x, y",2\n\n')).toEqual({ header: ["a","b"], rows: [["x, y","2"]], numeric: [false,true] });
expect(parseTable("a\tb\tc\n1\t2").rows).toEqual([["1","2",""]]);          // ragged → padded
expect(parseTable("a\tb").rows).toEqual([]);                               // header only
expect(parseTable("").header).toEqual([]);
expect(parseNumber("1,204")).toBe(1204); expect(parseNumber("−3.5")).toBe(-3.5); expect(parseNumber("n/a")).toBeNull();
expect(formatCell("1204", true, "en")).toBe("1,204");
expect(formatCell("72%", true, "fr")).toBe("72 %".replace(" ", " ") /* fr narrow nbsp before % is acceptable: assert startsWith("72") && endsWith("%") instead */);
expect(formatCell("1204", true, "ar")).toBe(new Intl.NumberFormat("ar").format(1204));
expect(highlightIndex(t, "column:Share")).toEqual({ column: 1, row: null });
expect(highlightIndex(t, "row:LAC")).toEqual({ column: null, row: 1 });
expect(highlightIndex(t, "column:Gone")).toEqual({ column: null, row: null });
expect(parseFigure("72%")).toEqual({ prefix: "", number: 72, decimals: 0, suffix: "%" });
expect(parseFigure("$1.25bn")).toEqual({ prefix: "$", number: 1.25, decimals: 2, suffix: "bn" });
expect(parseFigure("Most")).toEqual({ prefix: "", number: null, decimals: 0, suffix: "Most" });
expect(formatFigure(parseFigure("1,204"), 1204, "en")).toBe("1,204");
```

- [ ] **Step 2:** `pnpm vitest run lib/__tests__/data-table-parse.test.ts lib/__tests__/key-figures-parse.test.ts` → FAIL (module missing)
- [ ] **Step 3:** Implement both modules (pure, no imports beyond Intl)
- [ ] **Step 4:** Re-run → PASS

### Task 2: Section definitions + picker

**Files:**
- Create:
  - `payload/blocks/text-section.ts` (slug `textSection`, label "Text")
  - `payload/blocks/pictures.ts` (`pictures`, "Picture layout")
  - `payload/blocks/data-table.ts` (`dataTable`, "Data table")
  - `payload/blocks/chart.ts` (`chart`, "Chart")
  - `payload/blocks/key-figures.ts` (`keyFigures`, "Key figures")
  - `payload/components/table-preview.tsx` (client)
  - `public/admin/sections/{text,picture-layout,data-table,chart,key-figures}.svg`
- Modify:
  - `payload/blocks/picker.ts`: add the group `"Data & reports"` after `"Content"`, plus the 5 picture keys.
  - `payload/blocks/index.ts`: export them.
  - `payload/globals/homepage.ts` `HOMEPAGE_SECTIONS`: append `textSection` and `pictures` after `splitRow`, and the data three after `contentFeed`.
- Test: `lib/__tests__/data-sections-admin.test.ts`

**Fields** (all text `localizedText`/`localizedTextarea`; every block has `padding` via the existing `moreOptions` helper if others use it):
- **`textSection`:** `body` (`localizedRichText`, required), `width` select `reading` (default) | `wide`.
- **`pictures`:**
  - `heading`, `layout` select `grid` (default) | `feature` | `pair` | `full`.
  - `items` array, minRows 1, maxRows 12: `image` (`imageField`, required), `caption`, `credit`.
- **`dataTable`:**
  - `heading`, `data` (localized textarea, required, description "Paste from a spreadsheet: copy the cells, paste here. The first row is the header.").
  - `preview` (ui → `@/payload/components/table-preview#TablePreview`).
  - `highlight` (text, hidden in admin, set by clicking in the preview).
  - `firstColumnLabels` checkbox (default true).
  - `caption`, `source`, `sourceUrl` (with `urlValidate`).
- **`chart`:**
  - `heading`, `chartType` select (bar, groupedBar, stackedBar, line, area, pie, donut; default bar).
  - `data` (localized textarea, required), `highlight` (text: "Series to highlight (its column name)").
  - `unit`.
  - `annotations` array (`atLabel`, `text` maxLength 80).
  - `threshold` group (`value` number, `label`).
  - `caption`, `source`, `sourceUrl`, `alt` (localized textarea, required, "What the chart shows, for people using screen readers").
- **`keyFigures`:**
  - `heading`, `items` array min 2 max 6: `value` (text, required, "e.g. 72%, 1,204, $3m"), `label` (required), `note`.
  - `source`.

**`TablePreview`** (client):
- Reads the sibling `data`, `firstColumnLabels` and `highlight` with `useFormFields`.
- Writes `highlight` with `useField({ path: <sibling path> })`, where the sibling path is the UI field's `path` with its last segment replaced.
- Renders the parsed table (Task 1, pure).
- Clicking a header cell toggles `column:<text>`; clicking a first cell toggles `row:<text>`.
- Shows a hint: "Click a column heading or a row name to highlight it." Empty paste: "Paste data above to see the table."

- [ ] **Step 1: Failing tests**

```ts
expect([textSection, pictures, dataTable, chart, keyFigures].map((b) => [b.slug, b.labels?.singular, b.admin?.group])).toEqual([
  ["textSection","Text","Text & media"],["pictures","Picture layout","Text & media"],
  ["dataTable","Data table","Data & reports"],["chart","Chart","Data & reports"],["keyFigures","Key figures","Data & reports"]]);
expect(SECTION_GROUPS).toEqual(["Openings","Text & media","Content","Data & reports","Maps","Calls to action","Logos & quotes"]);
expect(HOMEPAGE_SECTIONS.map((b) => b.slug)).toEqual(expect.arrayContaining(["textSection","pictures","dataTable","chart","keyFigures"]));
expect(field(pictures,"items").maxRows).toBe(12); expect(field(keyFigures,"items").minRows).toBe(2);
for (const key of ["text","picture-layout","data-table","chart","key-figures"]) expect(existsSync(`public${SECTION_PICTURES[key]}`)).toBe(true);
```

- [ ] **Step 2:** Run → FAIL
- [ ] **Step 3:** Implement the definitions, picker, SVGs (480×270, `ccm-*` palette, shape-only, like the existing ones) and `TablePreview`. Run `pnpm payload generate:importmap`.
- [ ] **Step 4:** Run → PASS; `pnpm vitest run lib/__tests__/block-definitions-intact.test.ts lib/__tests__/payload-blocks.test.ts` → PASS

### Task 3: Adapters (Payload row → component props)

**Files:**
- Modify: `lib/content/internal/payload/blocks.ts` (5 new cases in `mapBlock`)
- Create: `lib/data/chart-section.ts` (server-only), which renders the SVG.
- Test: `lib/__tests__/data-sections-adapter.test.ts`

**Interfaces — produces** the `_type`s and props:
- `text-section` `{ body: PortableText[], width }`
- `picture-layout` `{ heading, layout, items: [{ image, caption, credit }] }` (image via `projectedImage`; rows without an image are dropped; the block is dropped when no items are left)
- `data-table` `{ heading, data, highlight, firstColumnLabels, caption, source, sourceUrl }` (raw `data`: the component parses it)
- `chart-section` `{ heading, svg: string | null, caption, source, sourceUrl, alt }`
- `key-figures` `{ heading, items: [{ value, label, note }], source }`
- `chartSectionSvg(row: { chartType; data; highlight; unit; heading; annotations; threshold }): string | null` — `parsePastedData` → `ChartInput` (series flagged `highlight` by case-insensitive name) → `renderStoryBlock("chart", input)`. Returns null on failure or empty data.

- [ ] **Step 1: Failing tests** — `pageBlocks([{blockType:"dataTable", id:"a", data:"x\ty\n1\t2", firstColumnLabels:true}])[0]` has `_type: "data-table"` and `data: "x\ty\n1\t2"`; a chart row with `data: "Gazi 72, Vanga 64"` yields `svg` containing `<svg`; a chart row with `data: ""` yields `svg: null`; a pictures row whose items have no image is dropped (`pageBlocks` returns `[]`); `key-figures` keeps item order.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS

### Task 4: Components

**Files:**
- Create:
  - `components/blocks/data/data-table.tsx` (server)
  - `components/blocks/data/key-figures.tsx` (client: count-up via IntersectionObserver, none when `prefers-reduced-motion`)
  - `components/blocks/data/chart-figure.tsx` (server: the frame, extracted from the portable-text renderer's chart frame and reused there)
  - `components/blocks/text-section.tsx`
  - `components/blocks/picture-layout.tsx`
- Modify:
  - `components/blocks/registry.tsx`: register the 5 `_type`s.
  - `components/portable-text-renderer.tsx`: `storyChart` uses `ChartFigure`.
- Test: `lib/__tests__/data-sections-render.test.tsx`

**Visuals:**
- **Tables** live in a `SectionContainer`:
  - Numbers aligned to the end with `tabular-nums`.
  - Header `font-heading`, zebra-free with hairline rows.
  - Highlighted column/row: `bg-amber-50 text-ccm-midnight font-semibold` with an amber top/inline-start rule.
  - Wrapper `overflow-x-auto`; first column `sticky start-0 bg-background` when `firstColumnLabels`.
  - `<caption>` and source below.
- **Figures:** `heading("xl")` numbers in `text-ccm-sea`, labels muted, `grid-cols-2 md:grid-cols-{n≤4}`.
- **Pictures:**
  - grid: `grid-cols-2 md:grid-cols-3`.
  - feature: one `md:col-span-2 md:row-span-2`.
  - pair: `md:grid-cols-2`.
  - full: one per row.
  - Each picture is a `figure` + `figcaption` (caption · credit) using `ZoomableImage`.
- **Text:** prose via `PortableTextRenderer` in `max-w-prose` (reading) or `max-w-5xl` (wide).

- [ ] **Step 1: Failing render tests** (react-dom/server `renderToStaticMarkup`):
  - The data table renders `<th>` per header and a `data-highlight="column"` on the highlighted column's cells.
  - Numeric cells carry the `text-end` class.
  - Arabic locale outputs `Intl.NumberFormat("ar")` digits.
  - The chart figure wrapper has `dir="ltr"`.
  - Picture layout `feature` gives the first figure `md:col-span-2`.
  - Key figures server markup contains the final formatted value (no-JS readers get the number).
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS

### Task 5: Rich text — tables, key figures, charts that render

**Files:**
- Modify:
  - `payload/blocks/rich-text-embeds.ts`:
    - New lexical blocks `dataTable` (interfaceName `RichTextDataTableBlock`) and `keyFigures` (`RichTextKeyFiguresBlock`), with the same fields minus localization and heading.
    - `storyChart` gains `pastedData` (textarea "Paste data (optional): fills the rows below on save").
    - `renderedSvg` and `renderStatus` get `hooks.beforeChange`.
  - `components/portable-text-renderer.tsx`: `dataTable` and `keyFigures` types, using the Task 4 components.
  - The lexical converter's known-embed list, if `lexical-converter.test.ts` asserts the set.
- Create: `payload/hooks/render-story-chart.ts`, exporting `renderChartFields(siblingData): Promise<{ svg: string | null; status: "ok" | "failed" }>`, which lazily `import()`s `lib/story-blocks/render`.
- Test: `lib/__tests__/story-chart-hook.test.ts`

The `renderedSvg` and `renderStatus` hooks:
- When `pastedData` is filled, convert it with `parsePastedData` into `labels` and `series` (on siblingData).
- Then render. Status is `ok` with the svg, or `failed` with no svg.

- [ ] **Step 1: Failing tests:**
  - `renderChartFields({chartType:"bar", pastedData:"A 1, B 2"})` → `status:"ok"` and `svg` contains `<svg`.
  - `renderChartFields({chartType:"bar"})` → `status:"failed"`.
  - The PT renderer renders a `dataTable` value into a `<table>`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS

### Task 6: Migration, seed, rendered check, commit

- [ ] Run `pnpm payload migrate:create data_sections` and confirm the migration only creates tables and enums. Run `node -e` over the file to confirm no quoted identifier is over 63 characters. Then `pnpm payload migrate` → applied.
- [ ] Create `scripts/demo/seed-data-sections.ts`. It creates or updates (by slug) a draft-then-published page `demo-data-sections` with one of each new section, via the Payload local API with `overrideAccess`. Run it. `--remove` deletes the page.
- [ ] `pnpm typecheck` → 0 errors. Run focused tests → PASS. `curl` `/admin/login` → 200.
- [ ] Screenshot `localhost:3001/{en,ar}/demo-data-sections` at 375 and 1280. Check the table highlight, sticky column scroll, figures, picture layouts, chart and text.
- [ ] Commit: `feat(cms): text, picture layout, data table, chart and key figure sections; CMS charts render`

## Slice 2 — Projects

### Task 7: Collections and links

**Files:**
- Modify:
  - `payload/collections/projects.ts`
  - The six content collections (`case-studies.ts`, `research-outputs.ts`, `news-posts.ts`, `events.ts`, `lived-experiences.ts`, `agendas.ts`): add `projectsField()` in the sidebar.
  - `payload.config.ts`: register `ProjectPages` after `Projects`.
- Create:
  - `payload/collections/project-pages.ts`
  - `payload/fields/projects.ts` (`projectsField(): RelationshipField` — `name:"projects"`, `relationTo:"projects"`, hasMany, label "Part of project", sidebar)
- Test: `lib/__tests__/payload-projects.test.ts`

**`projects`:**
- `versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 50 }`, read `publishedOnly`, `livePreviewAt(… /projects/<slug>)`.
- `status` → `stage` with the same options; label "Stage".
- Tabs:
  - **Page:** `...sectionsField({ blocks: PROJECT_SECTIONS })`.
  - **Pages in this project:** `{ name: "pages", type: "join", collection: "projectPages", on: "project", orderable: true, admin: { defaultColumns: ["title","slug","_status"] } }`.
  - **Details:** existing fields plus `coverImage`, `regions` (select hasMany, `REGION_OPTIONS`), `communities` (relationship hasMany); `description` relabelled "Summary".
  - **Search & sharing:** `meta_title`, `meta_description`, `ogImage`, `noindex`.
- Slug in the sidebar.
- `PROJECT_SECTIONS = HOMEPAGE_SECTIONS.map(withShortEnumNames)`.
- Group "Projects".

**`projectPages`:**
- Fields: `project` (relationship, required, index), `title` (localized, required).
- `slug`: `slugField("title")`, with `validate` refusing a slug used by another page of the same project ("Another page in this project already uses this address.").
- `menuLabel` (localized), `showInMenu` (checkbox, default true), sections (`PROJECT_SECTIONS` clone), Search & sharing tab.
- Drafts and autosave. Live preview to `/<lang>/projects/<projectSlug>/<slug>`: a project id-only value is resolved by the preview route, so the URL uses `/api/preview?projectPage=<id>` handled in Task 10.
- `useAsTitle: "title"`, group "Projects", `defaultColumns ["title","project","_status"]`.

- [ ] **Step 1: Failing tests:**
  - `Projects.versions.drafts` is truthy.
  - No field named `status` in the flattened Projects fields.
  - The join field is `{collection:"projectPages", on:"project", orderable:true}`.
  - The slug validator (exported `uniqueInProject`) returns the message when a stubbed `req.payload.find` returns another doc, and `true` otherwise.
  - Each of the 6 collections' flattened fields contains `projects` with `relationTo:"projects"`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement; `pnpm payload generate:importmap`; `pnpm payload generate:types`. **Step 4:** PASS
- [ ] **Step 5:** `pnpm payload migrate:create projects_as_pages` (status→stage rename on an empty table; new tables; `_rels` columns). Check the identifiers are ≤ 63 characters. Migrate.

### Task 8: Feeds know their project

**Files:**
- Modify:
  - `lib/content/feeds/types.ts`: `FeedFilters.projectIds: string[]`, `FeedContext.projectId?: string | null`.
  - `lib/content/feeds/engine.ts`: normalize `projectIds`.
  - `lib/content/internal/payload/feeds.ts`: `KindConfig.projects: string` = `"projects"` for all six kinds; a `filterWhere` clause like communities (explicit filter wins, else context).
  - `payload/blocks/content-feed.ts`: Filters gain "Project" (relationship to projects, hasMany).
  - `lib/content/internal/payload/blocks.ts` `contentFeedSettings`: `projectIds: idList(filters.projects)`.
  - `components/blocks/content-feed.tsx`: pass `projectId` into the context.
- Test: extend `lib/__tests__/content-feed-engine.test.ts` and `content-feed-resolve.test.ts`.

- [ ] **Step 1: Failing tests:**
  - `normalizeFeedSettings({filters:{projectIds:["p1"]}}).filters.projectIds` equals `["p1"]`.
  - A `filterWhere` (exported for test as `feedWhereForTest`) with `ctx.projectId:"p1"` and no filter contains `{projects:{in:["p1"]}}`.
  - With `filters.projectIds:["p2"]` it contains `["p2"]` and not `p1`.
- [ ] **Step 2–4:** FAIL → implement → PASS

### Task 9: Project readers

**Files:**
- Create: `lib/content/internal/payload/projects.ts`, `lib/content/projects.ts`
- Test: `lib/__tests__/project-reader.test.ts` (mocking `payload-source`)

**Interfaces — produces:**
- `ProjectSummary = { id, slug, name, summary, stage, startDate, endDate, logo, cover }`
- `ProjectMenuItem = { slug: string | null /* null = Overview */, label }`
- `ProjectView = ProjectSummary & { leadOrganization, partners: {name, slug, logo}[], website, menu: ProjectMenuItem[], meta… }`
- `listProjects(locale): Promise<ProjectSummary[]>` (published, sorted by name)
- `getProject(slug, locale): Promise<(ProjectView & { sections: unknown[] }) | null>`
- `getProjectPage(projectSlug, pageSlug, locale): Promise<{ project: ProjectView; page: { id, slug, title, sections, meta… } } | null>` — null when either is missing or unpublished.
- `projectPaths(): Promise<{ slug: string; pages: string[] }[]>` (sitemap)
- Menu: Overview, then the published `projectPages` with `showInMenu`, in join order (`sort: "_projects_pages_order"` or whatever field Payload's orderable join generates; read it from the generated types).

- [ ] Tests:
  - `getProjectPage("p","methods","en")` → null when the project query returns no docs (unpublished).
  - The menu puts Overview first and skips `showInMenu:false`.
  - Sections collapse to the locale with English fallback (reusing `collapseLocales`).
- [ ] FAIL → implement → PASS

### Task 10: Routes, frame, index, messages, preview, sitemap

**Files:**
- Create:
  - `app/[locale]/(main)/projects/page.tsx`
  - `app/[locale]/(main)/projects/[slug]/[[...page]]/page.tsx`
  - `components/projects/project-frame.tsx`, `project-menu.tsx`, `project-card.tsx`
- Modify:
  - `components/blocks/index.tsx`: `context.projectId` passed as `projectId`.
  - `messages/*.json`: a `projects` namespace (title, intro, empty, overview, stage.*, years, lead, partners, breadcrumb).
  - `app/sitemap.ts`: `/projects` and the project paths.
  - `app/api/preview/route.ts`: accept `projectPage=<id>` and resolve the path.
  - `lib/cms/edit-links.ts`: none needed (generic).

**Behaviour:**
- **Frame:** breadcrumbs (Projects › name › page). The header shows logo, name, a stage `Badge`, years (`start–end` / `since start`), and organisations. On the Overview only: summary and cover.
- **Menu:** a sticky (`top-14`) horizontal tab list (`overflow-x-auto`, `aria-current="page"`, `min-h-11`), shown when there are 2+ items.
- **Sections:** `<Blocks blocks={sections} context={{ projectId }} editHref=… pageEdit=…>`. Staff get "Edit this section" links to `/admin/collections/projects/<id>` or `/admin/collections/projectPages/<id>`.
- **Metadata:** `meta_title || name`, `meta_description || summary`, noindex.

- [ ] Render test (`lib/__tests__/project-frame.test.tsx`): the frame shows the breadcrumb, marks the active menu item `aria-current="page"`, and hides the menu with a single item.
- [ ] `pnpm typecheck` → 0

### Task 11: Seed, rendered check, commit

- [ ] Create `scripts/demo/seed-project.ts` (`--remove` supported):
  - Project "Coastal Livelihoods Study" with stage, dates, lead and partner organisations from existing rows.
  - Overview: hero, key figures, content feed (Research outputs + Case studies).
  - Pages: "Findings" (text + chart + data table), "Gallery" (picture layout), "Team" (people).
  - Links two existing research outputs and one case study to the project.
- [ ] Screenshot `/en/projects`, `/en/projects/<slug>`, `/en/projects/<slug>/findings`, and `/ar/...` at 375 and 1280. Check the menu scroll on a phone, the feed shows only linked items, and RTL.
- [ ] Commit: `feat(projects): projects are pages with their own sub-pages; content links to its project`

## Slice 3 — Site sub-pages

### Task 12: Parent page, address composition, breadcrumbs

**Files:**
- Modify:
  - `payload/collections/pages.ts`: `parent` relationship to `pages`, sidebar, `filterOptions` excluding self. A `beforeChange` hook `composeAddress`; an `afterChange` hook `cascadeAddress`, on publish when the slug changed.
  - `app/[locale]/(main)/[...slug]/page.tsx`: breadcrumbs when the slug has `/`.
- Create:
  - `payload/hooks/page-address.ts` (`composeAddress`, `cascadeAddress`, and the pure `leafOf(slug)`, `joinAddress(parentSlug, leaf)`)
  - `lib/content/internal/payload/page-ancestors.ts` (`pageAncestors(slug, locale): Promise<{ slug, title }[]>`, via a single `slug in [prefixes]` query)
  - `components/pages/page-breadcrumbs.tsx`
- Test: `lib/__tests__/page-address.test.ts`

- [ ] Tests:
  - `joinAddress("research-and-action","toolkits")` = `"research-and-action/toolkits"`.
  - `leafOf("a/b/c")` = `"c"`.
  - `composeAddress` sets `data.slug` to `parent/leaf` when `parent` is set, and to `leaf` when cleared.
  - Refuses a parent that is itself or a descendant: the validator message is "A page can't sit under itself or one of its own sub-pages."
  - `cascadeAddress` updates each child with `context.cascadingAddress` and no-ops when the slug is unchanged.
- [ ] Migration `page_parent` (a column on `pages` plus versions). Migrate.
- [ ] Screenshot `/en/research-and-action/toolkits` with breadcrumbs. Commit: `feat(pages): pick a parent page; sub-pages get breadcrumbs`

## Slice 4 — Reports & reader

### Task 13: Reader documents and chapter documents

**Files:**
- Create: `payload/collections/reader-documents.ts`.
  - Slug `readerDocuments`, labels "Reader document(s)", group "Reports & reader".
  - Drafts, live preview `/reader/<slug>`.
  - Fields: title (localized, required), slug, summary, cover, `project`, `researchOutput`.
  - Join `chapters` on `docsChapters.document`, `defaultSort: "order"`.
- Modify:
  - `payload/collections/docs-chapters.ts`: `document` relationship, the `collection` text hidden with a `beforeChange` that sets it to the document's slug (or keeps `global-agenda` when there's no document). Drafts, live preview. Help text in plain words.
  - `payload.config.ts`.
- Test: `lib/__tests__/payload-reader-documents.test.ts`
- [ ] Tests: the join config; `collection` is hidden; the sync hook sets `collection` from the document slug and keeps `global-agenda` without one.
- [ ] Migration `reader_documents`. It marks the existing `docs_chapters` rows `_status='published'` and writes their first version, the same as the communities migration did. Migrate.

### Task 14: Reader route for many documents

**Files:**
- Create:
  - `lib/reader/resolve-path.ts`, exporting `resolveReaderPath(segments: string[] | undefined, documentSlugs: string[]): { doc: string; chapter: string | null }`
  - `lib/content/internal/payload/reader.ts` (`readerDocument(slug, locale)`, `readerDocumentSlugs()`)
- Modify:
  - `lib/content/system.ts`: `getDocsChapters(collection)` reads chapters by `document.slug` OR legacy `collection`.
  - `app/[locale]/(main)/reader/[[...slug]]/page.tsx`: our hunks only. Resolve the path; title, breadcrumb and summary come from the document (Global Agenda falls back to today's messages).
- Test: `lib/__tests__/reader-path.test.ts`
- [ ] Tests:
  - `resolveReaderPath(undefined, ["climate-report"])` → `{doc:"global-agenda", chapter:null}`.
  - `(["introduction"], ["climate-report"])` → `{doc:"global-agenda", chapter:"introduction"}`.
  - `(["climate-report"], …)` → `{doc:"climate-report", chapter:null}`.
  - `(["climate-report","methods"], …)` → `{doc:"climate-report", chapter:"methods"}`.

### Task 15: Report section

**Files:**
- Create: `payload/blocks/report.ts`, `components/blocks/report-spotlight.tsx`, `public/admin/sections/report.svg`
- Modify:
  - `payload/blocks/report.ts`: slug `report`, label "Report", group "Data & reports".
  - `item`: relationship `["researchOutputs","readerDocuments"]`, required.
  - Fields: `heading`, `blurb`.
  - Add to `HOMEPAGE_SECTIONS` after `keyFigures`.
  - Adapter `report-spotlight` with `{ kind, id }` resolved at render (like feeds) by `getReportSpotlight(kind, id, locale)` in `lib/content/reports.ts`, giving cover, title, summary, href, versions.
- Test: adapter + render test (renders "Read online" link to `/research-and-action/research-outputs/<slug>` or `/reader/<slug>`; renders nothing when the item is unpublished).
- [ ] Migration `report_section`. Migrate.

### Task 16: Report page reads like the reader

**Files:**
- Modify: `app/[locale]/(main)/research-and-action/research-outputs/[slug]/page.tsx` (our hunks only).
  - In the Report layout, the aside gains `ReaderToc` (from `extractToc` over the body) under "At a glance".
  - Footnotes come from `extractFootnotes`, with `ReaderFootnotes` after the article.
  - "Part of project" links.
  - "Read in the reader" appears when a published reader document references this output.
- Modify: `lib/content/internal/payload/outputs.ts` to select `projects` (name, slug) and the linked reader document slug.
- [ ] Screenshot a report-layout output with headings at 1280 and 375.
- [ ] Commit slice 4: `feat(reports): many documents in the reader, a Report section, report pages with on-this-page navigation`

## Slice 5 — A clear admin

### Task 17: Navigation groups

**Files:**
- Modify: `admin.group` on every collection and global, plus the `collections` order in `payload.config.ts`, as specified in spec §4.5.
- Test: extend `lib/__tests__/payload-config.test.ts`: the ordered unique groups of visible collections equal `["Site pages","Projects","Reports & reader","Hub content","People & organisations","Pictures & files","Settings"]`.

### Task 18: Create home + Not published yet

**Files:**
- Modify: `payload/components/editor-dashboard.tsx`. A Create row (6 cards, hrefs `/admin/collections/<slug>/create` and `/admin/globals/...`, each with a one-line description) and a "Not published yet" list.
- Create: `payload/components/unpublished.ts` (pure: `unpublishedRows(docs, kind)`; a server read using `draft: true`, comparing `_status`). Test: `lib/__tests__/unpublished.test.ts`.
- Styles: reuse the existing card classes in `app/(payload)/custom.scss`.

### Task 19: Tabbed forms

**Files:**
- Create: `payload/fields/tabs.ts`, exporting `formTabs({ content, details?, sharing?, review? }): TabsField` (unnamed tabs labelled "Content", "Details", "Search & sharing", "Review"; empty tabs omitted).
- Modify: `pages.ts`, `news-posts.ts`, `research-outputs.ts`, `events.ts`, `case-studies.ts`, `lived-experiences.ts`, `agendas.ts`. Wrap the existing fields (no renames), move slug/featured/publish date to the sidebar, and rewrite help text that names Sanity, GROQ or internals.
- Test: `lib/__tests__/payload-form-tabs.test.ts`:
  - For each collection, `flattenFields` names are unchanged against a snapshot taken before (no data moves).
  - The first tab is "Content".
- [ ] `pnpm payload generate:types` shows no type changes for these collections (`git diff --stat payload-types.ts` limited to new collections). `/admin/login` 200.
- [ ] Commit slice 5: `feat(admin): plain navigation, a Create home, tabbed forms`

### Task 20: Final gate

- [ ] Full `pnpm test`, `pnpm typecheck`, eslint on changed files.
- [ ] Rendered sweep of every page touched (en and ar, 375 and 1280).
- [ ] Remove the demo seeds? No: keep the scripts, and remove the demo data with `--remove` only if the user asks. They're local only.
- [ ] Update memory (the programme note) and the runbook section listing the owed prod steps:
  - deploy
  - migrations run automatically
  - nothing to move
