# Admin home: drafts and submissions side by side

**Date:** 2026-11-24 · **Size:** small change · **Approved in chat by the user** (same day)

## Why

The admin home lists the team's unpublished drafts and members' submissions in two separate places, far apart. Each shows only a count, so neither says what is actually pending. The user asked for them to sit side by side, each with "working analysis of what's still pending", as part of making the CMS clearer for editors who aren't technical.

## What

Two panels in one row, right under the Create row. They stack when the admin is narrower than about two 20rem columns.

**Drafts** (pages, projects, project pages, reader documents whose newest version is a draft):
- The total, then a split: "never published" and "changes not live".
- A count per kind. Each count links to that kind's admin list filtered to drafts (`?where[_status][equals]=draft`). The list reads with `draft: true`, so it matches the count.
- The 5 newest drafts: kind, title, "new" or "changes", and when it was saved.
- An empty state that reads as good news.

**Waiting for review** (pending case studies, events, lived experiences, research outputs):
- The total, then how many were sent back to members for revision.
- A count per type. Each count links to that type's admin list filtered to pending.
- The 5 longest-waiting submissions, oldest first: type, title, and "sent in N days ago". The age turns amber at 7 days or more, using the chart read-back's amber colours (#FEF3C7 background, #78350F text).
- A link to the site's moderation page.
- An empty state that reads as good news.

The "Waiting for review (n)" shortcut tile is removed, since the panel replaces it. Create, Needs tags and Recent changes stay as they are.

## Non-goals and anti-goals

- No separate "oldest" line. The user asked what editorial purpose it served, and on its own it serves none. Drafts carry no age warning, because an old draft isn't urgent. A member's wait is the only time-sensitive thing, and the oldest-first list already puts it in the top row.
- No new look. Use the admin's existing `.ccm-card` and link styles and the `--ccm-*` tokens.
- No names of who saved a draft. Editor accounts hold only an email, so that is a later change.

## Approaches

1. **Chosen:** pure summary functions (tested) plus a presentational panel component (render-tested). The dashboard only fetches.
2. Inline everything in `editor-dashboard.tsx`, as the old cards do. Rejected: the counts and splits are logic that needs tests, and the file is already 300+ lines.

## Builder's calls

- "Waiting since" is `createdAt`. Only case studies have `reviewedAt`, so a resubmitted item counts from when it was first sent in.
- Drafts are read in full (`pagination: false`, few fields), so the split is exact. At CMS scale, drafts run to tens.
- Panel headings: "Drafts" and "Waiting for review".
