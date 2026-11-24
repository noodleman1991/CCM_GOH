// Serve the PDF engine (pdfium.wasm) and its fallback fonts from our own origin.
//
// @embedpdf loads both from cdn.jsdelivr.net by default, inside a web worker.
// The site CSP's connect-src doesn't (and shouldn't) allow that CDN, so the
// engine never started and no PDF opened; and text set in a font the PDF
// didn't embed drew as blanks. Copying the installed packages' files into
// public/ keeps them in step with the installed version on every install
// (local and on Vercel) without committing binaries.
// Runs from `postinstall`; public/vendor/ is git-ignored.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FALLBACK_FONT_FILES, PDF_FONTS_PATH } from "../../lib/pdf/fallback-font-files.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

function copyIfChanged(src, dest, label) {
  mkdirSync(dirname(dest), { recursive: true });
  if (!existsSync(dest) || statSync(dest).size !== statSync(src).size || statSync(dest).mtimeMs < statSync(src).mtimeMs) {
    copyFileSync(src, dest);
    console.log(`[copy-pdfium] ${label} updated`);
  }
}

const wasm = join(root, "node_modules", "@embedpdf", "pdfium", "dist", "pdfium.wasm");
if (!existsSync(wasm)) {
  console.warn("[copy-pdfium] @embedpdf/pdfium is not installed; PDF viewing will not work.");
  process.exit(0);
}
copyIfChanged(wasm, join(root, "public", "vendor", "pdfium.wasm"), "public/vendor/pdfium.wasm");

// The font packages are @embedpdf/engines' own dependencies, so (with pnpm)
// they resolve from there, not from the project root.
let requireFromEngines;
try {
  requireFromEngines = createRequire(createRequire(join(root, "package.json")).resolve("@embedpdf/engines"));
} catch {
  console.warn("[copy-pdfium] @embedpdf/engines is not installed; PDFs will open without fallback fonts.");
  process.exit(0);
}
for (const font of Object.values(FALLBACK_FONT_FILES).flat()) {
  let src;
  try {
    // Each package's entry is dist/index.*; its fonts sit in ../fonts.
    src = join(dirname(requireFromEngines.resolve(font.package)), "..", "fonts", font.file);
  } catch {
    src = null;
  }
  if (!src || !existsSync(src)) {
    console.warn(`[copy-pdfium] ${font.package}/fonts/${font.file} not found; PDFs that need it will show blanks.`);
    continue;
  }
  copyIfChanged(src, join(root, "public", PDF_FONTS_PATH, font.file), `public${PDF_FONTS_PATH}/${font.file}`);
  // All three Noto packages carry the same SIL Open Font License; it travels with the fonts.
  const license = join(dirname(src), "..", "LICENSE");
  if (existsSync(license)) copyIfChanged(license, join(root, "public", PDF_FONTS_PATH, "OFL.txt"), `public${PDF_FONTS_PATH}/OFL.txt`);
}
