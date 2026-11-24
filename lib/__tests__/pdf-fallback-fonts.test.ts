import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { describe, expect, it } from "vitest";
import { FontCharset } from "@embedpdf/models";
import { pdfFallbackFonts } from "@/lib/pdf/fallback-fonts";
import { FALLBACK_FONT_FILES } from "@/lib/pdf/fallback-font-files.mjs";

type Variant = { url: string; weight?: number; italic?: boolean };

describe("PDF fallback fonts", () => {
  const config = pdfFallbackFonts("https://hub.example");
  const urls = Object.values(config.fonts).flatMap((entry) => (entry as Variant[]).map((v) => v.url));

  it("asks our own site for every font, never a CDN", () => {
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) expect(url).toMatch(/^https:\/\/hub\.example\/vendor\/pdf-fonts\/[\w-]+\.ttf$/);
  });

  it("covers Arabic, Hebrew and the Latin family's other scripts, in regular and bold", () => {
    const weights = (charset: FontCharset) => (config.fonts[charset] as Variant[]).map((v) => v.weight);
    expect(weights(FontCharset.ARABIC)).toEqual([400, 700]);
    expect(weights(FontCharset.HEBREW)).toEqual([400, 700]);
    for (const charset of [FontCharset.CYRILLIC, FontCharset.GREEK, FontCharset.VIETNAMESE]) {
      expect(config.fonts[charset]).toEqual(expect.arrayContaining([expect.objectContaining({ weight: 400, italic: true })]));
    }
  });

  it("leaves Chinese, Japanese and Korean out (tens of MB each)", () => {
    for (const charset of [FontCharset.SHIFTJIS, FontCharset.HANGEUL, FontCharset.GB2312, FontCharset.CHINESEBIG5]) {
      expect(config.fonts[charset]).toBeUndefined();
    }
  });

  it("names only files the installed font packages ship", () => {
    // The packages are @embedpdf/engines' dependencies; resolve them the way the install step does.
    const fromEngines = createRequire(createRequire(join(process.cwd(), "package.json")).resolve("@embedpdf/engines"));
    for (const font of Object.values(FALLBACK_FONT_FILES).flat()) {
      expect(existsSync(join(dirname(fromEngines.resolve(font.package)), "..", "fonts", font.file)), font.file).toBe(true);
    }
  });
});
