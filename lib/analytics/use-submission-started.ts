"use client";

import { useCallback, useRef } from "react";
import { track, type SubmissionKind } from "@/lib/analytics/events";

/**
 * `submission_started` (Slice 11): once per form mount, on the first thing the
 * person types or picks — not on page open, which `$pageview` already counts.
 * Edits of an existing submission are not "starts" and stay silent; their
 * `submission_submitted` carries `is_resubmission: true`.
 *
 * Returns an `onInputCapture` handler for the form's root element. `input`
 * fires for text fields, contenteditable editors, selects and checkboxes,
 * and only on user action, so restored drafts and defaults don't count.
 */
export function useSubmissionStarted(kind: SubmissionKind, isEdit: boolean) {
  const fired = useRef(false);
  return useCallback(() => {
    if (isEdit || fired.current) return;
    fired.current = true;
    void track("submission_started", { kind });
  }, [kind, isEdit]);
}
