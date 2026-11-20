// Serve the PDF engine (pdfium.wasm) from our own origin.
//
// @embedpdf loads it from cdn.jsdelivr.net by default, inside a web worker.
// The site CSP's connect-src doesn't (and shouldn't) allow that CDN, so the
// engine never started and no PDF opened. Copying the installed package's
// file into public/ keeps it in step with the installed version on every
// install (local and on Vercel) without committing a 4.6 MB binary.
// Runs from `postinstall`; public/vendor/ is git-ignored.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const src = join(root, "node_modules", "@embedpdf", "pdfium", "dist", "pdfium.wasm");
const dest = join(root, "public", "vendor", "pdfium.wasm");

if (!existsSync(src)) {
  console.warn("[copy-pdfium] @embedpdf/pdfium is not installed; PDF viewing will not work.");
  process.exit(0);
}
mkdirSync(dirname(dest), { recursive: true });
if (!existsSync(dest) || statSync(dest).size !== statSync(src).size || statSync(dest).mtimeMs < statSync(src).mtimeMs) {
  copyFileSync(src, dest);
  console.log("[copy-pdfium] public/vendor/pdfium.wasm updated");
}
