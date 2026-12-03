/**
 * Upload the built editor guide to its private bucket.
 *   pnpm tsx --env-file=.env scripts/editor-guide/upload.ts <site folder>            lists what would be sent
 *   pnpm tsx --env-file=.env scripts/editor-guide/upload.ts <site folder> --execute  sends it
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { guideBucket, guideFile } from "../../lib/editor-guide/files";

const root = process.argv[2];
const execute = process.argv.includes("--execute");
if (!root || root.startsWith("--")) throw new Error("Give the site folder.");
const bucket = guideBucket(process.env);
if (execute && !bucket) throw new Error("EDITOR_GUIDE_R2_BUCKET must name a bucket the hub does not already use.");

const files = readdirSync(root, { recursive: true })
  .map((f) => String(f).split(path.sep).join("/"))
  .filter((f) => statSync(path.join(root, f)).isFile())
  .flatMap((f) => guideFile(f.split("/")) ?? []);
const bytes = files.reduce((n, f) => n + statSync(path.join(root, f.key)).size, 0);
console.log(`${files.length} files, ${(bytes / 1e6).toFixed(1)} MB → ${bucket ?? "(no bucket set)"}${execute ? "" : " (nothing sent: add --execute)"}`);

async function main() {
  const s3 = new S3Client({
    region: "auto",
    endpoint: process.env.R2_ENDPOINT,
    forcePathStyle: true,
    credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID!, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY! },
  });
  // index.html last, so it never points at files that are not there yet.
  for (const f of files.sort((a, b) => Number(a.key === "index.html") - Number(b.key === "index.html"))) {
    await s3.send(new PutObjectCommand({ Bucket: bucket!, Key: f.key, Body: readFileSync(path.join(root, f.key)), ContentType: f.type }));
  }
  console.log("done");
}
if (execute) main().catch((e) => { console.error(e); process.exit(1); });
