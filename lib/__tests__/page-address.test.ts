import { describe, expect, it, vi } from "vitest";
import {
  cascadeAddress,
  composeAddress,
  joinAddress,
  leafOf,
  PARENT_LOOP_MESSAGE,
  validateParent,
} from "@/payload/hooks/page-address";

const reqWith = (parents: Record<string, { slug: string }>, children: Array<{ id: string; slug: string }> = []) => {
  const update = vi.fn(async () => ({}));
  const req = {
    context: {},
    payload: {
      findByID: vi.fn(async ({ id }: { id: string }) => parents[id] ?? null),
      find: vi.fn(async () => ({ docs: children })),
      update,
    },
  };
  return { req, update };
};
type HookArgs = Parameters<typeof composeAddress>[0];
const compose = (data: Record<string, unknown>, originalDoc: Record<string, unknown> | undefined, req: unknown) =>
  composeAddress({ data, originalDoc, req, operation: originalDoc ? "update" : "create", context: {} } as unknown as HookArgs);

describe("page addresses", () => {
  it("joins a parent's address and a page's own", () => {
    expect(joinAddress("research-and-action", "toolkits")).toBe("research-and-action/toolkits");
    expect(joinAddress(null, "toolkits")).toBe("toolkits");
  });

  it("takes the last part of an address", () => {
    expect(leafOf("a/b/c")).toBe("c");
    expect(leafOf("about")).toBe("about");
  });
});

describe("composeAddress", () => {
  it("puts a page under its parent's address", async () => {
    const { req } = reqWith({ p1: { slug: "research-and-action" } });
    const out = await compose({ parent: "p1", slug: "toolkits" }, undefined, req);
    expect(out.slug).toBe("research-and-action/toolkits");
  });

  it("moves a page to its new parent's address", async () => {
    const { req } = reqWith({ p1: { slug: "research-and-action" } });
    const out = await compose({ parent: { id: "p1" }, slug: "old-section/toolkits" }, { parent: "p0", slug: "old-section/toolkits" }, req);
    expect(out.slug).toBe("research-and-action/toolkits");
  });

  it("keeps the parent when a save doesn't mention it", async () => {
    const { req } = reqWith({ p1: { slug: "research-and-action" } });
    const out = await compose({ slug: "guides" }, { parent: "p1", slug: "research-and-action/toolkits" }, req);
    expect(out.slug).toBe("research-and-action/guides");
  });

  it("brings a page back to the top when its parent is cleared", async () => {
    const { req } = reqWith({});
    const out = await compose({ parent: null, slug: "research-and-action/toolkits" }, { parent: "p1", slug: "research-and-action/toolkits" }, req);
    expect(out.slug).toBe("toolkits");
  });

  it("doesn't compose an address that loops through the page's own sub-page (the check then refuses the save)", async () => {
    const { req } = reqWith({ c1: { slug: "about/team" } });
    const out = await compose({ parent: "c1", slug: "about" }, { id: "p1", parent: null, slug: "about" }, req);
    expect(out.slug).toBe("about");
  });

  it("leaves an address alone when the page never had a parent (older pages wrote the / by hand)", async () => {
    const { req } = reqWith({});
    const out = await compose({ slug: "research-and-action/toolkits" }, { parent: null, slug: "research-and-action/toolkits" }, req);
    expect(out.slug).toBe("research-and-action/toolkits");
  });
});

describe("validateParent", () => {
  const args = (id: string | undefined, slug: string, req: unknown) => ({ id, data: { slug }, req }) as never;

  it("refuses the page itself", async () => {
    const { req } = reqWith({ p1: { slug: "about" } });
    expect(await validateParent("p1", args("p1", "about", req))).toBe(PARENT_LOOP_MESSAGE);
    expect(PARENT_LOOP_MESSAGE).toBe("A page can't sit under itself or one of its own sub-pages.");
  });

  it("refuses one of the page's own sub-pages", async () => {
    const { req } = reqWith({ c1: { slug: "about/team" } });
    expect(await validateParent("c1", args("p1", "about", req))).toBe(PARENT_LOOP_MESSAGE);
  });

  it("looks up the page's own address when a save doesn't include it", async () => {
    const { req } = reqWith({ p1: { slug: "about" }, c1: { slug: "about/team" } });
    expect(await validateParent("c1", { id: "p1", data: {}, req } as never)).toBe(PARENT_LOOP_MESSAGE);
  });

  it("judges by the stored address, not the one this save is about to compose (hooks run before checks)", async () => {
    const { req } = reqWith({ p1: { slug: "about" }, c1: { slug: "about/team" } });
    expect(await validateParent("c1", { id: "p1", data: { slug: "about/team/about" }, req } as never)).toBe(PARENT_LOOP_MESSAGE);
  });

  it("accepts any other page, or none", async () => {
    const { req } = reqWith({ p2: { slug: "research-and-action" } });
    expect(await validateParent("p2", args("p1", "about", req))).toBe(true);
    expect(await validateParent(null, args("p1", "about", req))).toBe(true);
  });
});

describe("cascadeAddress", () => {
  type AfterArgs = Parameters<typeof cascadeAddress>[0];
  type Child = { id: string; slug: string; _status?: string };
  /** Pages by parent, and each page's newest version as Payload's draft read returns it. */
  const tree = (children: Record<string, Child[]>, latest: Record<string, { _status: string }> = {}) => {
    const update = vi.fn(async () => ({}));
    const updateOne = vi.fn(async () => ({}));
    const req = {
      context: {},
      payload: {
        // The newest version (draft: true) and the live page as each child row says.
        findByID: vi.fn(async ({ id, draft }: { id: string; draft?: boolean }) =>
          draft ? (latest[id] ?? { _status: "published" }) : (Object.values(children).flat().find((c) => c.id === id) ?? null),
        ),
        find: vi.fn(async ({ where }: { where: { parent: { equals: string } } }) => ({ docs: children[where.parent.equals] ?? [] })),
        update,
        db: { updateOne },
      },
    };
    return { req, update, updateOne };
  };
  const run = (doc: Record<string, unknown>, previousDoc: Record<string, unknown>, req: unknown, context: Record<string, unknown> = {}) =>
    cascadeAddress({ doc, previousDoc, req, operation: "update", context } as unknown as AfterArgs);

  it("moves each sub-page when a published page's address changes", async () => {
    const { req, update } = tree({ p1: [{ id: "c1", slug: "old/team", _status: "published" }, { id: "c2", slug: "old/history", _status: "published" }] });
    await run({ id: "p1", slug: "new", _status: "published" }, { slug: "old" }, req);
    expect(update).toHaveBeenCalledTimes(2);
    expect(update).toHaveBeenCalledWith(
      expect.objectContaining({ collection: "pages", id: "c1", data: { slug: "new/team" }, context: expect.objectContaining({ cascadingAddress: true }) }),
    );
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "c2", data: { slug: "new/history" } }));
  });

  it("moves sub-pages even when the version before already had the new address — as after autosave (review fix 2026-11-21)", async () => {
    const { req, update } = tree({ p1: [{ id: "c1", slug: "old/team", _status: "published" }] });
    await run({ id: "p1", slug: "new", _status: "published" }, { slug: "new" }, req);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "c1", data: { slug: "new/team" } }));
  });

  it("keeps a sub-page's pending changes pending: its live address moves alone, its draft follows (review fix 2026-11-21)", async () => {
    const { req, update, updateOne } = tree({ p1: [{ id: "c1", slug: "old/team", _status: "published" }] }, { c1: { _status: "draft" } });
    await run({ id: "p1", slug: "new", _status: "published" }, { slug: "new" }, req);
    expect(updateOne).toHaveBeenCalledWith(expect.objectContaining({ collection: "pages", id: "c1", data: { slug: "new/team" } }));
    expect(update).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "c1", draft: true, data: { slug: "new/team" } }));
  });

  it("moves the whole tree: a sub-page's own sub-pages follow", async () => {
    const { req, update } = tree({
      p1: [{ id: "c1", slug: "old/team", _status: "published" }],
      c1: [{ id: "g1", slug: "old/team/alice", _status: "published" }],
    });
    await run({ id: "p1", slug: "new", _status: "published" }, { slug: "new" }, req);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "g1", data: { slug: "new/team/alice" } }));
  });

  it("stops moving sub-pages past a sane depth, whatever the data says", async () => {
    const { req, update } = tree({ p1: [{ id: "c1", slug: "old/team" }] });
    await run({ id: "p1", slug: "new", _status: "published" }, { slug: "old" }, req, { cascadeDepth: 12 });
    expect(update).not.toHaveBeenCalled();
  });

  it("leaves sub-pages that already sit under the page's address", async () => {
    const { req, update } = tree({ p1: [{ id: "c1", slug: "old/team", _status: "published" }] });
    await run({ id: "p1", slug: "old", _status: "published" }, { slug: "old" }, req);
    expect(update).not.toHaveBeenCalled();
  });

  it("waits for publishing: a saved draft doesn't move live addresses", async () => {
    const { req, update } = tree({ p1: [{ id: "c1", slug: "old/team", _status: "published" }] });
    await run({ id: "p1", slug: "new", _status: "draft" }, { slug: "old" }, req);
    expect(update).not.toHaveBeenCalled();
  });

  it("lets the cascade itself move the tree: a sub-page it saves doesn't start a second one", async () => {
    const { req, update } = tree({ c1: [{ id: "g1", slug: "old/team/alice", _status: "published" }] });
    await run({ id: "c1", slug: "new/team", _status: "published" }, { slug: "old/team" }, req, { cascadingAddress: true });
    expect(update).not.toHaveBeenCalled();
  });
});
