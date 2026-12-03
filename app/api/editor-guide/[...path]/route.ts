import { readFile } from "node:fs/promises";
import path from "node:path";
import { GetObjectCommand, S3Client, S3ServiceException } from "@aws-sdk/client-s3";
import { getActor, isStaff } from "@/lib/authz";
import { guideBucket, guideFile, singleRange } from "@/lib/editor-guide/files";

export const dynamic = "force-dynamic";

const PRIVATE = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
const text = (message: string, status: number) =>
  new Response(message, { status, headers: { ...PRIVATE, "Content-Type": "text/plain; charset=utf-8" } });

let client: S3Client | null = null;
function r2(): S3Client | null {
  const endpoint = process.env.R2_ENDPOINT;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  if (!endpoint || !accessKeyId || !secretAccessKey) return null;
  client ??= new S3Client({ region: "auto", endpoint, forcePathStyle: true, credentials: { accessKeyId, secretAccessKey } });
  return client;
}

/** A local copy of the guide (EDITOR_GUIDE_DIR), for `next dev` only. */
async function fromDisk(dir: string, key: string, type: string, range: string | undefined): Promise<Response> {
  let file: Buffer;
  try {
    file = await readFile(path.join(/* turbopackIgnore: true */ dir, key));
  } catch {
    return text("Not found", 404);
  }
  const headers: Record<string, string> = { ...PRIVATE, "Content-Type": type, "Accept-Ranges": "bytes" };
  if (!range) return new Response(new Uint8Array(file), { headers });
  const [a, b] = range.slice(6).split("-");
  const from = a ? Number(a) : Math.max(0, file.length - Number(b));
  const to = a && b ? Math.min(Number(b), file.length - 1) : file.length - 1;
  if (from > to) return new Response(null, { status: 416, headers: { ...headers, "Content-Range": `bytes */${file.length}` } });
  headers["Content-Range"] = `bytes ${from}-${to}/${file.length}`;
  return new Response(new Uint8Array(file.subarray(from, to + 1)), { status: 206, headers });
}

/**
 * GET /api/editor-guide/<file> — the editor guide, for staff (team_editor |
 * admin) only. The role is checked for every file, so a copied video address
 * opens nothing. Streamed rather than redirected to a signed URL: nothing
 * shareable leaves the hub, and the hub's CSP stays 'self'.
 */
export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const file = guideFile((await params).path);
  if (!file) return text("Not found", 404);

  const actor = await getActor();
  if (!actor) {
    if (file.key !== "index.html") return text("Sign in to see the editor guide.", 401);
    const signIn = new URL("/sign-in", request.url);
    signIn.searchParams.set("redirect_url", new URL(request.url).pathname);
    return new Response(null, { status: 307, headers: { ...PRIVATE, Location: signIn.toString() } });
  }
  if (!isStaff(actor)) return text("The editor guide is for hub editors and admins.", 403);

  const range = singleRange(request.headers.get("range"));
  const dir = process.env.EDITOR_GUIDE_DIR;
  if (dir && process.env.NODE_ENV !== "production") return fromDisk(dir, file.key, file.type, range);

  const bucket = guideBucket(process.env);
  const s3 = r2();
  if (!bucket || !s3) return text("The editor guide is not set up yet.", 503);

  try {
    const object = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: file.key, Range: range }), {
      abortSignal: request.signal,
    });
    if (!object.Body) return text("Not found", 404);
    const headers: Record<string, string> = { ...PRIVATE, "Content-Type": file.type, "Accept-Ranges": "bytes" };
    if (object.ContentLength != null) headers["Content-Length"] = String(object.ContentLength);
    if (object.ContentRange) headers["Content-Range"] = object.ContentRange;
    return new Response(object.Body.transformToWebStream(), { status: object.ContentRange ? 206 : 200, headers });
  } catch (error) {
    const status = error instanceof S3ServiceException ? error.$metadata.httpStatusCode : undefined;
    if (status === 404) return text("Not found", 404);
    if (status === 416) return text("Range not satisfiable", 416);
    console.error("editor guide:", error);
    return text("The editor guide could not load.", 502);
  }
}
