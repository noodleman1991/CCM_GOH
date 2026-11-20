import { describe, expect, it } from "vitest";
import { CREATE_CARDS, newestUnpublished, unpublishedRows } from "@/payload/components/unpublished";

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
