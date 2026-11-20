# Projects, sub-pages and data sections — design

**Date:** 2026-11-20 · **Status:** user said "plan and go ahead, run till done" (no further questions) · **Branch:** `master` (local commits, not pushed — a push deploys production)

Follows the page-builder programme (2026-09-28 → 09-29) and its editor-experience project. Picks up the never-built project 5 ("content forms cleanup") for the forms editors create with.

## 1. Why

Editors who are not technical (team editors, community leads) must be able to **review and create content on their own**, including **new project pages with sub-pages**, built from **reusable sections**: data tables, picture layouts, charts, key figures and reports. A project's pages hold the hub's own content (case studies, research outputs, news, events, lived experiences, agendas), present data, and carry reports, using the **existing report layout and reader**.

Found while reading the code (2026-11-20):

- Pages, the homepage and communities already share a 19-section builder with pictures, groups, live preview and "Edit this section" links.
- **Projects** exist as a type, but with 0 entries: only facts (name, status, dates, partners), no page, no address, filed under "People & organisations".
- **Sub-pages** exist only by typing a slash into a page address; there is no parent, no breadcrumbs and no menu.
- **No plain long-text section, no table, no picture grid, no chart section.** Charts and timelines exist only inside rich text.
- **A chart added in the CMS never shows:** the rich-text `storyChart` block keeps a read-only `renderedSvg` that only the members' editor fills (via `/api/story-blocks/render`). Nothing fills it on a CMS save, so the site withholds the chart.
- The **reader** is hard-wired to one document (`COLLECTION = "global-agenda"`). A chapter's document is a free-text box where editors type `global-agenda`, and chapters publish instantly, with no draft or preview.
- Content forms are long single columns. Only 9 of 23 collections use tabs, collapsibles or the sidebar at all.

**Success:**
- (a) An editor who has never seen the admin can create a project, give it three sub-pages, put a table, a chart, a picture grid and the project's research outputs on them, preview the result, and publish it, with no help.
- (b) A chart, table or set of key figures added anywhere in the CMS shows on the site.
- (c) A report can be read online chapter by chapter, and any number of reports can live in the reader.
- (d) Every create form opens on its content, with the details and the search-and-sharing settings one tab away.

## 2. Goals, non-goals, anti-goals

**Goals:**
- Projects as pages, with sub-pages.
- Sub-pages for site pages.
- Six new sections:
  - Text
  - Picture layout
  - Data table
  - Chart
  - Key figures
  - Report
- Table and key figures also usable inside rich text.
- Charts rendered on save.
- A reader for many documents.
- Report pages that read like the reader.
- A clear admin: navigation, a "Create" home, tabbed forms.

**Non-goals:**
- Deeper nesting than project → page and page → sub-page.
- Project search in Algolia.
- Restyling Payload.
- Inline type-on-the-page editing.
- Charts in Arabic numerals (the chart engine is LTR-only today and stays so).

**Anti-goals (failure even if it "works"):**
- A bare form: a table that is a grid of text inputs, or a chart that is a label/value form.
- A dumbed-down tool that drops the pro depth: the highlight gesture, annotations, threshold, source.
- Hardcoded vocabularies where the CMS should decide.
- Developer words in labels.
- Anything that changes how an existing page looks.
- A migration that rewrites existing content.

## 3. Approaches considered (sub-pages)

| Approach | Trade-off | Verdict |
|---|---|---|
| **A. Project record + separate "Project pages" type** (each with `project`, address and sections; listed inside the project form with "Add a page") | Each sub-page gets its own draft, publish, history, preview and edit links. The URL is owned by the project. One extra type in the menu. | **Chosen.** |
| B. Sub-pages as an array inside the project document | One giant form. One publish for everything. Preview can't target a sub-page. | Rejected: unclear for editors. |
| C. Projects' sub-pages are ordinary `pages` with a polymorphic parent | One list mixes site pages and project pages. Slug cascades across two types. A polymorphic join is shakier. | Rejected. |

For **site pages** the address already encodes the hierarchy (`research-and-action/toolkits`). A **Parent page** picker composes the address, so nothing stored changes meaning.

## 4. Design

### 4.1 Projects

**`projects` (existing, 0 rows everywhere):**
- Gains drafts with autosave and live preview at `/<lang>/projects/<slug>`.
- Its lifecycle field `status` is **renamed `stage`**, because drafts plus a field named `status` collide in Postgres (known gotcha). It is safe now because the table is empty.
- Form tabs:
  - **Page:** the Sections list, the project's Overview page.
  - **Pages in this project:** a join field listing its Project pages (title, address, menu, status), with **Add a page**.
  - **Details:**
    - Name, summary (the old `description`), logo, cover image.
    - Stage, type, start and end dates, website.
    - Lead organisation, partner organisations.
    - Regions (multi), communities, tags, location (as today).
  - **Search & sharing:** meta title and description, sharing image, hide from search engines.
  - **Sidebar:** address (slug).
- Read access becomes published-only, staff edit (as today).

**`projectPages` (new, "Project pages"):**
- Fields: project (required), title, address (slug, unique within its project), a menu label (optional, short), **Show in the project menu** (default on), sections, and Search & sharing.
- Drafts, autosave, live preview at `/<lang>/projects/<project>/<address>`.
- Menu order: drag in the project's "Pages in this project" list (join `orderable`). The site menu follows that order.

**Hub content links to projects:**
- Case studies, research outputs, news, events, lived experiences and agendas each gain **Part of project** (hasMany relationship to projects, in the sidebar).
- Migration: additive columns on the `_rels` tables only.

**The site:**
- `/projects`: all published projects as cards (logo or cover, name, stage, years, summary). Titles and copy come from messages in 4 languages.
- `/projects/<slug>` and `/projects/<slug>/<page>` share a **project frame**:
  - Breadcrumbs: Projects › Project › Page.
  - Header: logo, name, stage badge, years, lead and partner organisations, summary. The summary shows on the Overview only; sub-pages get a compact header.
  - **Project menu:** Overview + menu pages as tabs, sticky and horizontally scrollable on phones, RTL-correct.
  - Then the page's sections, each knowing the project.
- Staff see "Edit this section" plus the page pill.
- Metadata from Search & sharing, falling back to name and summary.
- Both routes appear in `app/sitemap.ts`.

**Feeds know their project:**
- `FeedFilters.projectIds` filters on each kind's `projects` field.
- `FeedContext.projectId` applies when a feed on a project page sets no project filter, like `communityId` today.
- The Content feed's Filters gain **Project**.

### 4.2 Sub-pages for site pages

- `pages` gains **Parent page** (relationship to pages, not itself or its descendants), shown beside the address.
- On save, the address becomes `<parent address>/<own last part>`. Clearing the parent leaves the last part.
- When a page's **published** address changes, its children's addresses follow, by re-saving them.
- Site pages whose address has a `/` show **breadcrumbs** built from the ancestors' titles (looked up by address prefix). This works for the 9 existing pages with no data change.

### 4.3 New sections

All six join the shared library, so they're available on the homepage, pages, communities, projects and project pages. Each has a plain name, a picker picture (480×270 schematic SVG in `ccm-*` colours) and a group. A new picker group, **Data & reports**, sits between "Content" and "Maps".

| Section | Group | What the editor does | What visitors see |
|---|---|---|---|
| **Text** | Text & media | Writes in the full rich-text editor: headings, lists, links, images, video, info boxes, charts, tables, key figures. Picks width: Reading (default) or Wide. | Prose in the site's reading style; a heading becomes an anchor. |
| **Picture layout** | Text & media | Adds 1–12 pictures, each with a caption and credit. Picks a layout: **Grid** (default) · **Feature** (one large, the rest beside it) · **Side by side** · **Full width**. Optional heading. | A gallery in that layout; click a picture to enlarge it (existing `zoomable-image`). Mobile stacks. |
| **Data table** | Data & reports | **Pastes from a spreadsheet** (or CSV). The first row is the header. A live preview under the box shows the table. **Click a column or row in the preview to highlight it** (the story gesture). Options: first column as row labels (default on), caption, source and link, number alignment automatic. | An editorial table: right-aligned locale-formatted numbers, highlighted column/row in amber against calm blues, sticky first column and horizontal scroll on phones, caption and source below. |
| **Chart** | Data & reports | Pastes data (same parser as the members' studio). Picks a type: bar, grouped, stacked, line, area, pie, donut. Picks the series to highlight by name. Optional: annotations, threshold, caption, source, alt text. | The existing chart engine's SVG, rendered on the server at read time, framed with caption and source (same frame as rich-text charts). |
| **Key figures** | Data & reports | 2–6 figures, each a value (e.g. `72%`, `1,204`), label and optional note. Optional heading and source. | Big numbers in a row (2–3 per row on phones), counting up on entry; no motion with reduced-motion. |
| **Report** | Data & reports | Picks **one research output** or **one reader document**. Optionally overrides the heading and blurb. | A spotlight: cover, type badge, title, summary, **Read online** (the report page or the reader), and per-language **downloads** for research outputs (existing `ResearchOutputVersions`). |

**Inside rich text:** the lexical editor gains **Data table** and **Key figures** blocks (same fields, not localized because the rich text already is), rendered by the Portable Text renderer with the same components.

**Charts on save:**
- The rich-text `storyChart` gets a field-level `beforeChange` hook on `renderedSvg` and `renderStatus`. It calls the existing `renderStoryBlock("chart", …)`, lazily imported (jsdom).
- It also gets a **Paste data** box that fills labels and series when filled.
- The members' editor path is unchanged.

### 4.4 Reports and the reader

**Reader documents (new, "Reader documents"):**
- Fields: title, address, summary, cover, project (optional), linked research output (optional, for downloads).
- **Chapters:** a join of `docsChapters` on a new `document` relationship, sorted by their position.
- Drafts and preview.

**`docsChapters`:**
- Gains `document`.
- The old free-text `collection` is hidden and kept in sync: chapters without a document still belong to `global-agenda`, so the live reader is unchanged.
- Gains drafts. The migration marks the 12 existing chapters published, the same pattern as communities.

**Reader route:**
- `/reader` and `/reader/<chapter>` keep serving the Global Agenda exactly as today.
- `/reader/<document>` and `/reader/<document>/<chapter>` serve any reader document.
- The document's title, breadcrumb and back link come from the document, not hard-coded strings.

**Report pages** (research outputs with the Report layout):
- The sticky sidebar gains **On this page**: the existing `ReaderToc`, scroll-spy over the body's headings, shown at 2+ headings.
- The body gains numbered footnotes (existing `ReaderFootnotes`).
- A **Part of project** link.
- **Read in the reader** when a reader document links this output.

### 4.5 A clear admin

**Navigation, in this order, in plain words:**

| Group | Holds |
|---|---|
| Site pages | Homepage, Pages, Communities |
| Projects | Projects, Project pages |
| Reports & reader | Reader documents, Reader chapters |
| Hub content | News, Events, Case studies, Lived experiences, Research outputs, Agendas, Testimonials, External sources |
| People & organisations | Organisations, Authors |
| Pictures & files | Media, Files |
| Settings | Vocabularies, users, site settings |

Legacy types (Community pages (old), case study drafts) stay hidden or admin-only as today.

**Admin home** (staff), above today's cards:
- A **Create** row of plain cards with one line each:
  - New page — "A page on the site, or under another page"
  - New project — "A project with its own pages"
  - News post
  - Event
  - Reader document
  - Upload pictures
- **Not published yet:** pages, projects, project pages and reader documents whose newest version is an unpublished draft, with who and when. This is the "review before it goes live" list.

**Tabbed forms** (unnamed tabs: no stored data moves, no migration):
- Pages: **Page** (sections) · **Search & sharing**, with address and parent in the sidebar.
- Projects, project pages, reader documents: as above.
- News, research outputs, events, case studies, lived experiences, agendas: **Content** · **Details** (taxonomy, places, dates, links, projects) · **Search & sharing** (where present) · **Review** (moderation status, notes; moderated types only).
  - Sidebar: address, featured, publish date.
  - Help text rewritten in plain words where it currently names Sanity, GROQ or field internals.

## 5. Constraints

- **Payload 3.88:**
  - Never give two usages of one block slug custom `dbName`s.
  - Declare new block lists after old ones.
  - Clone fields per list (`cloneFieldList`).
  - Long tables and enums use `withShortEnumNames`.
  - Postgres identifiers ≤ 63 characters (check the generated migration).
  - Field access must return booleans.
  - Don't name a drafts field `status`.
- **Admin client components** import pure modules only (never `lib/content`, `next/headers`, `@/lib/prisma`). Run `curl /admin` after admin changes.
- **Reads:** select-only and low depth (2 MB data-cache limit). Published reads need explicit `_status` filters where needed.
- **Messages:** 4 languages, Arabic per the typography rules (Lalezar headings 16px+, Tajawal UI).
- **Layout:** mobile-first; logical properties for RTL; `min-h-11` targets; existing tokens (`heading()`, `SectionContainer`, `ccm-*`).
- **Shared working tree:** another session's uncommitted PostHog work sits in the tree, including `reader/[[...slug]]/page.tsx` and `research-outputs/[slug]/page.tsx`. Commit only this project's hunks, never theirs.
- **Database:** migrations are additive and generated with `payload migrate:create` against local Postgres (`:5433`). Nothing is pushed: a push deploys production and runs migrations there.

## 6. Build order

Each slice is verified (tsc, focused tests, `/admin` 200, a rendered page check on the dev server, 375 and 1280, en and ar where it's a page) and committed before the next.

1. **Data & picture sections:**
   - Text, Picture layout, Data table, Chart, Key figures (definitions, adapters, components, picker pictures, admin table preview with the highlight gesture).
   - Rich-text table and key figures.
   - Charts rendered on save.
   - One migration.
2. **Projects:**
   - Collection changes, project pages, Part of project, feed project filter, migration.
   - Routes, frame, index, sitemap, messages, edit links, live preview.
3. **Site sub-pages:** parent picker, address composition and cascade, breadcrumbs.
4. **Reports & reader:** reader documents, chapter document and drafts, reader route, Report section, report page TOC, footnotes and project link. Migration.
5. **Clear admin:** navigation groups, Create home + Not published yet, tabbed forms, plain help text.

## 7. Testing

**Unit tests:**
- Table parsing and highlight resolution.
- Chart section to `ChartInput`.
- Key-figure value parsing (prefix, suffix, decimals, locale).
- Feed project filter and context default.
- Sub-page address composition and cascade selection.
- Breadcrumb ancestry.
- Reader route resolution (legacy chapter vs document vs document/chapter).
- Chart-render field hook (ok / failed).
- Section adapters (Payload row → component props).

**Rendered checks** on seeded local data (a seed script creates a demo project with three pages using every new section, plus a reader document):
- `/projects`, project overview and sub-pages, a page with each new section, a report page, the reader on a new document and on the Global Agenda (unchanged), at 375 and 1280, en and ar.

**Admin:**
- `/admin` 200 after every admin change.
- Signed-in admin screens can't be driven by the agent (Clerk). Admin layout is checked by config tests plus the user's own look, as before.

## 8. Left to the builder

- Exact copy for messages.
- SVG picture drawings.
- Card visuals within the existing card language.
- How the chart section stores the pasted data (one localized textarea, parsed at read time, is the default).
- Seed content wording.
