import { describe, it, expect } from "vitest";
import {
  docCommentIds,
  docCommentQuote,
  docMentionIds,
  docPlainText,
  isStorableDocContent,
  isTiptapDoc,
  onlyCommentMarksChanged,
} from "@/lib/collaboration/doc-content";

const t = (text: string, marks?: { type: string; attrs?: Record<string, unknown> }[]) => ({
  type: "text",
  text,
  ...(marks ? { marks } : {}),
});
const doc = (...paras: unknown[][]) => ({
  type: "doc" as const,
  content: paras.map((content) => ({ type: "paragraph", content })),
});
const c = (id: string) => ({ type: "comment", attrs: { commentId: id } });

describe("doc content shape", () => {
  it("accepts editor JSON and legacy Portable Text, rejects the rest", () => {
    expect(isTiptapDoc({ type: "doc", content: [] })).toBe(true);
    expect(isTiptapDoc({ type: "doc" })).toBe(true);
    expect(isTiptapDoc([])).toBe(false);
    expect(isStorableDocContent([])).toBe(true);
    expect(isStorableDocContent({ type: "doc", content: [] })).toBe(true);
    expect(isStorableDocContent({ type: "paragraph" })).toBe(false);
    expect(isStorableDocContent("hello")).toBe(false);
    expect(isStorableDocContent(null)).toBe(false);
  });

  it("rejects absurdly large payloads", () => {
    const huge = doc([t("x".repeat(2_100_000))]);
    expect(isStorableDocContent(huge)).toBe(false);
  });
});

describe("anchored comments", () => {
  const d = doc([t("Heat "), t("waves hit", [c("c1")]), t(" hard")], [t("sleep", [c("c2"), { type: "bold" }]), t(" and "), t("mood", [c("c1")])]);

  it("lists thread ids in document order, once each", () => {
    expect(docCommentIds(d)).toEqual(["c1", "c2"]);
  });

  it("quotes the anchored text (all runs joined, truncated)", () => {
    expect(docCommentQuote(d, "c1")).toBe("waves hitmood");
    expect(docCommentQuote(d, "c2")).toBe("sleep");
    expect(docCommentQuote(doc([t("a".repeat(300), [c("x")])]), "x", 10)).toHaveLength(10);
  });

  it("returns nothing for legacy content", () => {
    expect(docCommentIds([{ _type: "block" }])).toEqual([]);
    expect(docCommentQuote([], "c1")).toBe("");
  });
});

describe("mentions and plain text", () => {
  it("collects mentioned user ids once", () => {
    const d = {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            { type: "mention", attrs: { id: "u1", label: "Ana" } },
            t(" and "),
            { type: "mention", attrs: { id: "u2", label: "Bo" } },
            { type: "mention", attrs: { id: "u1", label: "Ana" } },
          ],
        },
      ],
    };
    expect(docMentionIds(d)).toEqual(["u1", "u2"]);
  });

  it("previews plain text with collapsed spaces", () => {
    expect(docPlainText(doc([t("Hello")], [t("world")]))).toBe("Hello world");
  });
});

describe("onlyCommentMarksChanged (what a commenter may save)", () => {
  const before = doc([t("Climate anxiety in "), t("young people", [{ type: "bold" }])]);

  it("allows adding a comment anchor (which splits a text run)", () => {
    const after = doc([t("Climate "), t("anxiety", [c("c1")]), t(" in "), t("young people", [{ type: "bold" }])]);
    expect(onlyCommentMarksChanged(before, after)).toBe(true);
  });

  it("allows resolving (removing) an anchor", () => {
    const anchored = doc([t("Climate "), t("anxiety", [c("c1")]), t(" in "), t("young people", [{ type: "bold" }])]);
    expect(onlyCommentMarksChanged(anchored, before)).toBe(true);
  });

  it("refuses any text change", () => {
    const after = doc([t("Climate "), t("dread", [c("c1")]), t(" in "), t("young people", [{ type: "bold" }])]);
    expect(onlyCommentMarksChanged(before, after)).toBe(false);
  });

  it("refuses formatting changes", () => {
    const after = doc([t("Climate anxiety in young people")]);
    expect(onlyCommentMarksChanged(before, after)).toBe(false);
  });

  it("refuses link changes hidden in mark attrs", () => {
    const a = doc([t("source", [{ type: "link", attrs: { href: "https://a.org" } }])]);
    const b = doc([t("source", [{ type: "link", attrs: { href: "https://evil.example" } }])]);
    expect(onlyCommentMarksChanged(a, b)).toBe(false);
  });

  it("ignores null/empty default attrs and key order", () => {
    const a = { type: "doc", content: [{ type: "image", attrs: { src: "x", caption: "", lqip: null } }] };
    const b = { type: "doc", content: [{ attrs: { src: "x" }, type: "image" }] };
    expect(onlyCommentMarksChanged(a, b)).toBe(true);
  });

  it("refuses non-doc input", () => {
    expect(onlyCommentMarksChanged([], before)).toBe(false);
    expect(onlyCommentMarksChanged(before, "x")).toBe(false);
  });
});

import { rankSlashItems } from "@/components/collaboration/doc-editor/menus";

describe("slash menu ranking", () => {
  const items = [
    { id: "todo", title: "To-do list", keywords: ["task", "checkbox"] },
    { id: "bullets", title: "Bulleted list", keywords: ["ul"] },
    { id: "table", title: "Table", keywords: ["grid"] },
    { id: "h2", title: "Heading 2", keywords: ["heading"] },
  ];
  it("keeps the grouped order with no query", () => {
    expect(rankSlashItems(items, "").map((i) => i.id)).toEqual(["todo", "bullets", "table", "h2"]);
  });
  it("puts a title prefix before a keyword hit", () => {
    expect(rankSlashItems(items, "ta").map((i) => i.id)).toEqual(["table", "todo"]);
  });
  it("matches any word of the title", () => {
    expect(rankSlashItems(items, "list").map((i) => i.id)).toEqual(["todo", "bullets"]);
  });
  it("drops what doesn't match", () => {
    expect(rankSlashItems(items, "zzz")).toEqual([]);
  });
});
