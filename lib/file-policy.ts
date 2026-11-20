/**
 * What can be shared in a collaboration workspace, and how big. Pure: the
 * browser uses it for the file picker and to fill in a missing type, the
 * server (presign route + confirm action) to decide.
 *
 * Research on climate and mental health runs on more than office documents:
 * interview recordings, transcripts, survey exports, photos from the field.
 * Scriptable formats (SVG, HTML) are deliberately absent: files are served
 * with the type they were uploaded with.
 *
 * MAX_FILE_SIZE (bytes) still comes from the environment. ALLOWED_FILE_TYPES
 * is no longer read: it could only ever repeat this table.
 */

export type FileKind = "pdf" | "document" | "spreadsheet" | "slides" | "text" | "image" | "audio" | "video";

type FileType = { ext: string[]; mime: string[]; kind: FileKind };

/** First extension and first MIME type are the canonical ones. */
const FILE_TYPES: FileType[] = [
  { ext: ["pdf"], mime: ["application/pdf"], kind: "pdf" },
  { ext: ["docx"], mime: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"], kind: "document" },
  { ext: ["doc"], mime: ["application/msword"], kind: "document" },
  { ext: ["odt"], mime: ["application/vnd.oasis.opendocument.text"], kind: "document" },
  { ext: ["rtf"], mime: ["application/rtf", "text/rtf"], kind: "document" },
  { ext: ["xlsx"], mime: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"], kind: "spreadsheet" },
  { ext: ["xls"], mime: ["application/vnd.ms-excel"], kind: "spreadsheet" },
  { ext: ["ods"], mime: ["application/vnd.oasis.opendocument.spreadsheet"], kind: "spreadsheet" },
  { ext: ["csv"], mime: ["text/csv"], kind: "spreadsheet" },
  { ext: ["pptx"], mime: ["application/vnd.openxmlformats-officedocument.presentationml.presentation"], kind: "slides" },
  { ext: ["ppt"], mime: ["application/vnd.ms-powerpoint"], kind: "slides" },
  { ext: ["odp"], mime: ["application/vnd.oasis.opendocument.presentation"], kind: "slides" },
  { ext: ["txt"], mime: ["text/plain"], kind: "text" },
  { ext: ["md", "markdown"], mime: ["text/markdown", "text/x-markdown"], kind: "text" },
  { ext: ["png"], mime: ["image/png"], kind: "image" },
  { ext: ["jpg", "jpeg"], mime: ["image/jpeg"], kind: "image" },
  { ext: ["webp"], mime: ["image/webp"], kind: "image" },
  { ext: ["gif"], mime: ["image/gif"], kind: "image" },
  { ext: ["mp3"], mime: ["audio/mpeg"], kind: "audio" },
  { ext: ["m4a"], mime: ["audio/mp4", "audio/x-m4a"], kind: "audio" },
  { ext: ["wav"], mime: ["audio/wav", "audio/x-wav", "audio/wave"], kind: "audio" },
  { ext: ["mp4"], mime: ["video/mp4"], kind: "video" },
];

const BY_MIME = new Map(FILE_TYPES.flatMap((t) => t.mime.map((m) => [m, t] as const)));
const BY_EXT = new Map(FILE_TYPES.flatMap((t) => t.ext.map((e) => [e, t] as const)));

/** For <input type="file" accept>. */
export const ACCEPT_ATTR = FILE_TYPES.flatMap((t) => t.ext.map((e) => `.${e}`)).join(",");

const DEFAULT_MAX = 50_000_000;
const MAX_FILE_SIZE = Number(process.env.MAX_FILE_SIZE || DEFAULT_MAX) || DEFAULT_MAX;

export function maxFileSize(): number {
  return MAX_FILE_SIZE;
}

function extOf(fileName: string): string {
  const m = /\.([a-z0-9]{1,10})$/i.exec(fileName.trim());
  return m ? m[1].toLowerCase() : "";
}

/**
 * The type to upload a file as. Browsers often report nothing for .md or
 * .m4a, and some report CSV as application/vnd.ms-excel: a known type is
 * kept, anything else falls back to the one for the file's extension.
 */
export function resolveContentType(fileName: string, browserType: string): string | null {
  const type = browserType.split(";")[0].trim().toLowerCase();
  if (BY_MIME.has(type)) return type;
  return BY_EXT.get(extOf(fileName))?.mime[0] ?? null;
}

/** What sort of file this is (for icons and how it opens). */
export function fileKind(contentType: string): FileKind | null {
  return BY_MIME.get(contentType.split(";")[0].trim().toLowerCase())?.kind ?? null;
}

/** Opens in the browser (rather than downloading). */
export function opensInBrowser(contentType: string): boolean {
  const kind = fileKind(contentType);
  return kind === "pdf" || kind === "image" || kind === "audio" || kind === "video" || kind === "text";
}

export function isAllowedUpload(contentType: string, size: number): { ok: true } | { ok: false; error: string } {
  if (!Number.isFinite(size) || size <= 0) return { ok: false, error: "Empty file." };
  if (size > MAX_FILE_SIZE) {
    return { ok: false, error: `File exceeds the ${Math.round(MAX_FILE_SIZE / 1_000_000)}MB limit.` };
  }
  if (!BY_MIME.has(contentType)) return { ok: false, error: "File type not allowed." };
  return { ok: true };
}
