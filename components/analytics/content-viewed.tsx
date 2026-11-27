"use client";

import { useEffect } from "react";
import { track, type ContentKind } from "@/lib/analytics/events";

/**
 * `content_viewed` (Slice 11) for a detail page: the document id, so views
 * join to `submission_submitted` / `submission_moderated` by id even after a
 * slug changes or the content moves between Sanity and Payload. Rendered by
 * the server page, which knows the id and the backend that served it.
 * A no-op until analytics consent.
 */
export function ContentViewed({
  kind,
  contentId,
  backend,
}: {
  kind: ContentKind;
  contentId: string;
  backend: "sanity" | "payload";
}) {
  useEffect(() => {
    if (contentId) void track("content_viewed", { kind, content_id: contentId, backend });
  }, [kind, contentId, backend]);
  return null;
}
