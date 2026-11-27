"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics/events";

const BUCKETS = [25, 50, 75, 100] as const;
export type ReaderBucket = (typeof BUCKETS)[number];

/**
 * The buckets newly passed when the viewport's bottom edge sits `viewportBottom`
 * px below the article's top, for an article `height` px tall. Pure, so the
 * maths is tested without a layout engine.
 */
export function newBuckets(viewportBottom: number, height: number, reached: ReadonlySet<number>): ReaderBucket[] {
  if (height <= 0) return [];
  const seen = Math.min(1, Math.max(0, viewportBottom / height)) * 100;
  return BUCKETS.filter((b) => seen >= b && !reached.has(b));
}

/**
 * Reader analytics (Slice 11): `reader_opened` once per chapter, then
 * `reader_progress` the first time the bottom of the viewport passes 25 /
 * 50 / 75 / 100 % of the article. Renders nothing; `track()` is a no-op
 * until the visitor has accepted analytics.
 *
 * `contentId` is `collection/slug` — chapters have no other stable id, and
 * the slug is part of the public URL already.
 */
export function ReaderAnalytics({
  targetId,
  contentId,
  language,
}: {
  targetId: string;
  contentId: string;
  language: string;
}) {
  useEffect(() => {
    void track("reader_opened", { kind: "agenda", content_id: contentId, file_language: language });

    const el = document.getElementById(targetId);
    if (!el) return;
    const reached = new Set<number>();
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      for (const bucket of newBuckets(window.innerHeight - rect.top, rect.height, reached)) {
        reached.add(bucket);
        void track("reader_progress", { content_id: contentId, percent_bucket: bucket });
      }
      if (reached.size === BUCKETS.length) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    measure(); // a short chapter can be fully on screen without a scroll
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId, contentId, language]);

  return null;
}
