import { describe, it, expect } from "vitest";
import {
  toStoredItems,
  diffAnnotations,
  baselineOf,
  mergeAnnotationChanges,
  reviveAnnotation,
  fingerprint,
  type StoredItem,
} from "@/lib/collaboration/annotations";

const item = (id: string, extra: Record<string, unknown> = {}): StoredItem => ({
  annotation: { id, pageIndex: 0, type: 9, ...extra },
});

describe("toStoredItems", () => {
  it("keeps well-formed items, drops binary context, duplicates and junk", () => {
    const raw = [
      { annotation: { id: "a", pageIndex: 0, type: 9 }, ctx: { data: "binary" } },
      { annotation: { id: "a", pageIndex: 1 } },
      { annotation: { id: "", pageIndex: 0 } },
      { annotation: { id: "b", pageIndex: -1 } },
      { nope: true },
      "x",
    ];
    expect(toStoredItems(raw)).toEqual([{ annotation: { id: "a", pageIndex: 0, type: 9 } }]);
    expect(toStoredItems(null)).toEqual([]);
  });
  it("caps very long notes", () => {
    const [it0] = toStoredItems([{ annotation: { id: "a", pageIndex: 0, contents: "x".repeat(5000) } }]);
    expect(it0.annotation.contents).toHaveLength(4000);
  });
});

describe("diffAnnotations", () => {
  it("sends only what changed, and what's gone", () => {
    const base = baselineOf([item("a", { contents: "hi" }), item("b"), item("c")]);
    const changes = diffAnnotations(base, [item("a", { contents: "hi there" }), item("b"), item("d")]);
    expect(changes.upserts.map((u) => u.annotation.id)).toEqual(["a", "d"]);
    expect(changes.deletes).toEqual(["c"]);
  });
  it("ignores key order and server-stamped fields", () => {
    const base = baselineOf([{ annotation: { type: 9, pageIndex: 0, id: "a", custom: { authorId: "u1" }, author: "Dana" } }]);
    expect(diffAnnotations(base, [item("a")])).toEqual({ upserts: [], deletes: [] });
    expect(fingerprint({ b: 1, a: [1, { d: 2, c: 3 }] })).toBe(fingerprint({ a: [1, { c: 3, d: 2 }], b: 1 }));
  });
});

describe("mergeAnnotationChanges", () => {
  const stored = [item("mine", { custom: { authorId: "u1" }, author: "Dana" }), item("theirs", { custom: { authorId: "u2" }, author: "Sami" }), item("old")];
  const dana = { id: "u1", name: "Dana", canModerate: false };

  it("stamps new annotations with their author; nobody can forge the owner", () => {
    const { items } = mergeAnnotationChanges(stored, { upserts: [item("new", { custom: { authorId: "u2" }, author: "Sami" })], deletes: [] }, dana);
    const created = items.find((i) => i.annotation.id === "new")!;
    expect(created.annotation.custom).toEqual({ authorId: "u1" });
    expect(created.annotation.author).toBe("Dana");
  });
  it("lets you change and delete your own, not someone else's", () => {
    const { items, rejected } = mergeAnnotationChanges(
      stored,
      { upserts: [item("mine", { contents: "edited" }), item("theirs", { contents: "hijack" })], deletes: ["theirs"] },
      dana
    );
    expect(rejected.sort()).toEqual(["theirs", "theirs"]);
    expect(items.find((i) => i.annotation.id === "theirs")!.annotation.contents).toBeUndefined();
    const mine = items.find((i) => i.annotation.id === "mine")!.annotation;
    expect(mine.contents).toBe("edited");
    expect(mine.custom).toEqual({ authorId: "u1" });
    expect(mine.author).toBe("Dana");
  });
  it("editors may tidy anyone's; the owner stays", () => {
    const { items, rejected } = mergeAnnotationChanges(stored, { upserts: [item("theirs", { contents: "fixed typo" })], deletes: [] }, { id: "u9", name: "Ed", canModerate: true });
    expect(rejected).toEqual([]);
    expect(items.find((i) => i.annotation.id === "theirs")!.annotation).toMatchObject({ contents: "fixed typo", custom: { authorId: "u2" }, author: "Sami" });
  });
  it("older ownerless annotations stay open to anyone who may annotate", () => {
    const { items, rejected } = mergeAnnotationChanges(stored, { upserts: [], deletes: ["old"] }, dana);
    expect(rejected).toEqual([]);
    expect(items.map((i) => i.annotation.id)).toEqual(["mine", "theirs"]);
  });
  it("another person's concurrent additions survive my save", () => {
    const serverNow = [...stored, item("sami-new", { custom: { authorId: "u2" } })];
    const { items } = mergeAnnotationChanges(serverNow, { upserts: [item("dana-new")], deletes: [] }, dana);
    expect(items.map((i) => i.annotation.id)).toEqual(expect.arrayContaining(["sami-new", "dana-new"]));
  });
});

describe("reviveAnnotation", () => {
  it("turns date strings back into Dates", () => {
    const a = reviveAnnotation({ id: "a", pageIndex: 0, created: "2026-11-20T10:00:00.000Z", modified: "nonsense" });
    expect(a.created).toBeInstanceOf(Date);
    expect("modified" in a).toBe(false);
  });
});
