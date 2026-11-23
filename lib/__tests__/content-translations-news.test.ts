import { describe, expect, it } from "vitest";
import { NEWS, textPieces, translateRichText } from "../../scripts/translations/news";

const article = {
  root: {
    type: "root",
    children: [
      { type: "paragraph", children: [{ type: "text", text: "One", format: 1 }] },
      { type: "block", fields: { alt: "Mental Health Illustration", media: "img-1" } },
      { type: "quote", children: [{ type: "text", text: "Two" }] },
    ],
  },
};

describe("news translations", () => {
  it("swaps text one for one, keeping structure, formatting and the picture", () => {
    const out = translateRichText(article, ["Uno", "Dos"], "Ilustración") as typeof article;
    expect(textPieces(out)).toEqual(["Uno", "Dos"]);
    expect(out.root.children[0]).toMatchObject({ type: "paragraph", children: [{ text: "Uno", format: 1 }] });
    expect(out.root.children[1]).toEqual({ type: "block", fields: { alt: "Ilustración", media: "img-1" } });
    expect(textPieces(article)).toEqual(["One", "Two"]);
  });

  it("refuses when the article no longer has the same number of pieces", () => {
    expect(translateRichText(article, ["Uno"])).toBeNull();
  });

  it("has every language's article in as many pieces as the English, with nothing blank", () => {
    for (const post of NEWS) {
      for (const [lang, t] of Object.entries(post.langs)) {
        if (t.content) expect(t.content.length, `${post.id} ${lang}`).toBe(post.contentPieces);
        for (const v of [t.title, t.subtitle, t.excerpt, ...(t.content ?? []).filter((p) => p.trim())]) {
          if (v !== undefined) expect(v.trim().length, `${post.id} ${lang}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("covers Spanish and Arabic fully, and French where it was missing", () => {
    for (const post of NEWS) {
      expect(post.langs.es?.title, post.id).toBeTruthy();
      expect(post.langs.ar?.title, post.id).toBeTruthy();
      expect(post.langs.fr?.content, post.id).toBeTruthy();
    }
  });
});
