/**
 * The editor guide's file names and byte ranges. Pure, so it is unit-tested.
 * The guide is a static page (built outside the repo, which is public) whose
 * files live in a private bucket; only names of this shape are ever read.
 */
const TYPES: Record<string, string> = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  woff2: "font/woff2",
  jpg: "image/jpeg",
  mp4: "video/mp4",
};

const ALLOWED =
  /^(?:index\.html|guide\.css|guide\.js|guide-data\.js|f\/[a-z0-9-]+\.woff2|[vp]\/[a-z0-9-]+\.(?:mp4|jpg)|s\/[a-z0-9-]+\/\d{2}\.jpg)$/;

/** The guide file a request asks for, or null when it is not one of ours. */
export function guideFile(path: string[]): { key: string; type: string } | null {
  const key = path.join("/");
  if (!ALLOWED.test(key)) return null;
  return { key, type: TYPES[key.slice(key.lastIndexOf(".") + 1)] };
}

/** A single `bytes=a-b` range as the storage API takes it; anything else means the whole file. */
export function singleRange(header: string | null): string | undefined {
  return header && /^bytes=(?:\d+-\d*|-\d+)$/.test(header) ? header : undefined;
}

/**
 * The guide's bucket. The CMS media bucket has a public hostname and the repo
 * is public, so the guide needs a bucket of its own: unset, or set to either of
 * the hub's other buckets, the guide is off.
 */
export function guideBucket(env: Record<string, string | undefined>): string | null {
  const bucket = env.EDITOR_GUIDE_R2_BUCKET;
  if (!bucket) return null;
  const shared = [
    env.PAYLOAD_R2_BUCKET,
    env.R2_BUCKET,
    env.CLOUDFLARE_R2_COLLAB_BUCKET,
    env.CLOUDFLARE_R2_BUCKET_NAME,
    "ccm-collab",
  ];
  return shared.includes(bucket) ? null : bucket;
}
