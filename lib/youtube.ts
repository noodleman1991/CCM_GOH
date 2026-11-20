const YT = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube(?:-nocookie)?\.com\/embed\/)([\w-]{11})/;

/** Extract a YouTube video id from a URL (only YouTube allowed in v1). */
export function youtubeId(url: string): string | null {
  const m = url.match(YT);
  return m ? m[1] : null;
}

/**
 * The still YouTube serves for the first link that is a YouTube video, or
 * `null`. `img.youtube.com` is the host the CSP and `images.remotePatterns`
 * already allow; `hqdefault` exists for every video (unlike `maxresdefault`).
 */
export function youtubeThumbnail(...links: (string | null | undefined)[]): string | null {
  for (const link of links) {
    const id = link ? youtubeId(link) : null;
    if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  }
  return null;
}
