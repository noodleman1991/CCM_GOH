import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const query = vi.fn();
vi.mock("@/lib/content/internal/payload-source", () => ({ query: (...args: unknown[]) => query(...args) }));

import { addressPrefixes, pageAncestors, pageTrail } from "@/lib/content/internal/payload/page-ancestors";

beforeEach(() => query.mockReset());

describe("addressPrefixes", () => {
  it("lists the addresses above a page, nearest the top first", () => {
    expect(addressPrefixes("a/b/c")).toEqual(["a", "a/b"]);
    expect(addressPrefixes("about")).toEqual([]);
  });
});

describe("pageAncestors", () => {
  it("finds the pages above this one in one query, in order from the top", async () => {
    query.mockResolvedValue({ docs: [{ slug: "a/b", title: "Bee" }, { slug: "a/b/c", title: "Sea" }, { slug: "a", title: "Ay" }] });
    expect(await pageAncestors("a/b/c", "en")).toEqual([
      { slug: "a", title: "Ay" },
      { slug: "a/b", title: "Bee" },
    ]);
    expect(query).toHaveBeenCalledTimes(1);
    expect(query.mock.calls[0][0]).toMatchObject({ collection: "pages", where: { slug: { in: ["a", "a/b", "a/b/c"] } }, locale: "en" });
  });

  it("brings the page's own title in the same query, for the last crumb", async () => {
    query.mockResolvedValue({ docs: [{ slug: "a", title: "Ay" }, { slug: "a/b", title: "Bee" }] });
    expect(await pageTrail("a/b", "en")).toEqual({ ancestors: [{ slug: "a", title: "Ay" }], title: "Bee" });
    expect(query).toHaveBeenCalledTimes(1);
  });

  it("skips an address with no page of its own (older pages wrote the / by hand)", async () => {
    query.mockResolvedValue({ docs: [] });
    expect(await pageAncestors("research-and-action/toolkits", "en")).toEqual([]);
  });

  it("doesn't ask at all for a top-level page", async () => {
    expect(await pageAncestors("about", "en")).toEqual([]);
    expect(query).not.toHaveBeenCalled();
  });

  it("drops a page with no title in this language rather than show an empty crumb", async () => {
    query.mockResolvedValue({ docs: [{ slug: "a", title: null }] });
    expect(await pageAncestors("a/b", "fr")).toEqual([]);
  });
});
