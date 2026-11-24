import { describe, expect, it, vi } from "vitest";
import { notPublishedYet } from "@/payload/components/not-published-yet";

/**
 * The Drafts panel's read (2026-11-24). `draft: true` reads each item's newest
 * version; the plain read says which have a live one.
 */
type Doc = { id: string; title?: string; name?: string; _status: string; updatedAt: string };
const newest: Record<string, Doc[]> = {
  pages: [
    { id: "p1", title: "About", _status: "draft", updatedAt: "2026-11-20T00:00:00.000Z" },
    { id: "p2", title: "Join", _status: "draft", updatedAt: "2026-11-21T00:00:00.000Z" },
    { id: "p3", title: "Home", _status: "published", updatedAt: "2026-11-01T00:00:00.000Z" },
  ],
  projects: [{ id: "x1", name: "Delta", _status: "draft", updatedAt: "2026-11-22T00:00:00.000Z" }],
};
const live: Record<string, Doc[]> = {
  pages: [
    { id: "p1", title: "About", _status: "published", updatedAt: "2026-11-01T00:00:00.000Z" },
    { id: "p3", title: "Home", _status: "published", updatedAt: "2026-11-01T00:00:00.000Z" },
  ],
};
type Args = { collection: string; where?: { _status?: { equals?: string } }; draft?: boolean };
const payload = {
  find: async ({ collection, where, draft }: Args) => ({
    docs: ((draft ? newest : live)[collection] ?? []).filter((d) => d._status === where?._status?.equals),
  }),
};

describe("the Drafts panel's read (2026-11-24)", () => {
  it("counts drafts by their newest version and says which were never published", async () => {
    const drafts = await notPublishedYet(payload as never);
    expect(drafts).toMatchObject({ total: 3, neverPublished: 2, changesNotLive: 1 });
    expect(drafts?.rows.map((r) => r.label)).toEqual(["Delta", "Join", "About"]);
  });

  it("says it couldn't check instead of showing nothing waiting, and logs why", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const failing = {
      find: async (args: Args) => {
        if (args.collection === "readerDocuments") throw new Error("connection refused");
        return payload.find(args);
      },
    };
    await expect(notPublishedYet(failing as never)).resolves.toBeNull();
    expect(logged).toHaveBeenCalledWith(expect.stringContaining("[admin home]"), expect.any(Error));
    logged.mockRestore();
  });
});
