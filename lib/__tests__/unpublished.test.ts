import { describe, expect, it } from "vitest";
import { CREATE_CARDS, draftsSummary, newestUnpublished, unpublishedRows } from "@/payload/components/unpublished";

describe("the admin home's \"Not published yet\" list (2026-11-20)", () => {
  it("keeps the items whose newest version is a draft", () => {
    const rows = unpublishedRows(
      [
        { id: "p1", title: "Our team", _status: "draft", updatedAt: "2026-11-19T10:00:00.000Z" },
        { id: "p2", title: "About", _status: "published", updatedAt: "2026-11-20T10:00:00.000Z" },
      ],
      "pages",
    );
    expect(rows.map((r) => r.label)).toEqual(["Our team"]);
  });

  it("says whether visitors can already see an earlier version", () => {
    const rows = unpublishedRows(
      [
        { id: "p1", title: "Our team", _status: "draft", updatedAt: "2026-11-19T10:00:00.000Z" },
        { id: "p3", title: "Join us", _status: "draft", updatedAt: "2026-11-18T10:00:00.000Z" },
      ],
      "pages",
      new Set(["p3"]),
    );
    expect(rows.find((r) => r.label === "Our team")?.neverPublished).toBe(true);
    expect(rows.find((r) => r.label === "Join us")?.neverPublished).toBe(false);
  });

  it("names each item the way its type does, and opens it for editing", () => {
    const [project] = unpublishedRows([{ id: "x1", name: "Coastal Livelihoods Study", _status: "draft", updatedAt: "2026-11-19T10:00:00.000Z" }], "projects");
    expect(project).toMatchObject({ kind: "Project", label: "Coastal Livelihoods Study", href: "/admin/collections/projects/x1" });
    const [page] = unpublishedRows([{ id: "y1", _status: "draft", updatedAt: "2026-11-19T10:00:00.000Z" }], "projectPages");
    expect(page).toMatchObject({ kind: "Project page", label: "Untitled project page", href: "/admin/collections/projectPages/y1" });
  });

  it("lists the newest first, a few at a time", () => {
    const a = unpublishedRows([{ id: "a", title: "A", _status: "draft", updatedAt: "2026-11-01T00:00:00.000Z" }], "pages");
    const b = unpublishedRows([{ id: "b", title: "B", _status: "draft", updatedAt: "2026-11-03T00:00:00.000Z" }], "readerDocuments");
    const c = unpublishedRows([{ id: "c", name: "C", _status: "draft", updatedAt: "2026-11-02T00:00:00.000Z" }], "projects");
    expect(newestUnpublished([...a, ...b, ...c], 2).map((r) => r.label)).toEqual(["B", "C"]);
  });

  const draft = (id: string, kind: Parameters<typeof unpublishedRows>[1], updatedAt: string, live = false) =>
    unpublishedRows([{ id, title: id, name: id, _status: "draft", updatedAt }], kind, live ? new Set([id]) : new Set());

  it("counts every draft and splits never published from changes not live (2026-11-24)", () => {
    const summary = draftsSummary(
      [
        { kind: "pages", rows: [...draft("p1", "pages", "2026-11-01T00:00:00.000Z"), ...draft("p2", "pages", "2026-11-02T00:00:00.000Z"), ...draft("p3", "pages", "2026-11-03T00:00:00.000Z", true)] },
        { kind: "projects", rows: draft("x1", "projects", "2026-11-04T00:00:00.000Z", true) },
      ],
      5,
    );
    expect(summary).toMatchObject({ total: 4, neverPublished: 2, changesNotLive: 2 });
  });

  it("counts each kind and links to its drafts, in a fixed order", () => {
    const summary = draftsSummary(
      [{ kind: "pages", rows: [...draft("p1", "pages", "2026-11-01T00:00:00.000Z"), ...draft("p2", "pages", "2026-11-02T00:00:00.000Z"), ...draft("p3", "pages", "2026-11-03T00:00:00.000Z")] }],
      5,
    );
    expect(summary.byKind.map((k) => k.kind)).toEqual(["pages", "projects", "projectPages", "readerDocuments"]);
    // Said the way people count: "3 pages", "1 project" (2026-11-24).
    expect(summary.byKind[0]).toEqual({ kind: "pages", text: "3 pages", count: 3, href: "/admin/collections/pages?where[_status][equals]=draft" });
    expect(summary.byKind[2]).toEqual({ kind: "projectPages", text: "0 project pages", count: 0, href: null });
    expect(summary.byKind[3].text).toBe("0 reader documents");
    const one = draftsSummary([{ kind: "projects", rows: draft("x1", "projects", "2026-11-01T00:00:00.000Z") }], 5);
    expect(one.byKind[1].text).toBe("1 project");
  });

  it("lists the newest n across kinds", () => {
    const summary = draftsSummary(
      [
        { kind: "pages", rows: draft("old", "pages", "2026-11-01T00:00:00.000Z") },
        { kind: "readerDocuments", rows: draft("newest", "readerDocuments", "2026-11-09T00:00:00.000Z") },
        { kind: "projects", rows: draft("middle", "projects", "2026-11-05T00:00:00.000Z") },
      ],
      2,
    );
    expect(summary.rows.map((r) => r.label)).toEqual(["newest", "middle"]);
    expect(summary.total).toBe(3);
  });
});

describe("the admin home's Create row", () => {
  it("offers six things to make, each opening a new one, each said in one line", () => {
    expect(CREATE_CARDS.map((c) => c.label)).toEqual(["New page", "New project", "News post", "Event", "Reader document", "Upload pictures"]);
    for (const card of CREATE_CARDS) {
      expect(card.href).toMatch(/^\/admin\/(collections\/[A-Za-z]+\/create|globals\/[A-Za-z]+)$/);
      expect(card.description.length).toBeGreaterThan(10);
    }
    expect(CREATE_CARDS[0]).toMatchObject({ href: "/admin/collections/pages/create", description: "A page on the site, or under another page" });
    expect(CREATE_CARDS[1]).toMatchObject({ href: "/admin/collections/projects/create", description: "A project with its own pages" });
  });
});
