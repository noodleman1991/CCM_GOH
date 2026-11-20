"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type SaveState = "idle" | "unsaved" | "saving" | "saved" | "error";

/**
 * Debounced autosave that can't lose an edit:
 * - one pending value + timer PER DOC (switching docs used to cancel the
 *   previous doc's save — a shared timer);
 * - `flush()` saves immediately (on switching docs, going back, unmount);
 * - the browser warns before closing the tab with unsaved changes;
 * - a failed save keeps the value and reports "error" so the UI can retry.
 */
export function useDocAutosave(
  save: (docId: string, content: unknown) => Promise<{ ok: boolean }>,
  delayMs = 800
) {
  const pending = useRef(new Map<string, unknown>());
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const inflight = useRef(new Map<string, Promise<void>>());
  const [state, setState] = useState<Record<string, SaveState>>({});
  const saveRef = useRef(save);
  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  const setDocState = useCallback((docId: string, s: SaveState) => {
    setState((prev) => (prev[docId] === s ? prev : { ...prev, [docId]: s }));
  }, []);

  const run = useCallback(
    async (docId: string): Promise<void> => {
      const timer = timers.current.get(docId);
      if (timer) clearTimeout(timer);
      timers.current.delete(docId);
      if (!pending.current.has(docId)) return inflight.current.get(docId);
      // Serialize saves per doc so an older value can't land after a newer one.
      const previous = inflight.current.get(docId) ?? Promise.resolve();
      const job = previous.then(async () => {
        if (!pending.current.has(docId)) return;
        const content = pending.current.get(docId);
        pending.current.delete(docId);
        setDocState(docId, "saving");
        let ok = false;
        try {
          ok = (await saveRef.current(docId, content)).ok;
        } catch {
          ok = false;
        }
        if (!ok) {
          // Keep the newest value for a retry unless a newer edit arrived.
          if (!pending.current.has(docId)) pending.current.set(docId, content);
          setDocState(docId, "error");
        } else {
          setDocState(docId, pending.current.has(docId) ? "unsaved" : "saved");
        }
      });
      inflight.current.set(docId, job);
      await job;
      if (inflight.current.get(docId) === job) inflight.current.delete(docId);
    },
    [setDocState]
  );

  const schedule = useCallback(
    (docId: string, content: unknown) => {
      pending.current.set(docId, content);
      setDocState(docId, "unsaved");
      const timer = timers.current.get(docId);
      if (timer) clearTimeout(timer);
      timers.current.set(
        docId,
        setTimeout(() => void run(docId), delayMs)
      );
    },
    [delayMs, run, setDocState]
  );

  const flush = useCallback(
    async (docId?: string) => {
      const ids = docId ? [docId] : [...pending.current.keys()];
      await Promise.all(ids.map((id) => run(id)));
    },
    [run]
  );

  const discard = useCallback((docId: string) => {
    const timer = timers.current.get(docId);
    if (timer) clearTimeout(timer);
    timers.current.delete(docId);
    pending.current.delete(docId);
  }, []);

  // Leaving the page with unsaved text: save what we can and ask the browser
  // to confirm. Unmount (tab switch inside the workspace) flushes everything.
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      // Unsent edits OR a save still in flight (navigation would abort it).
      if (pending.current.size === 0 && inflight.current.size === 0) return;
      void flush();
      e.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      void flush();
    };
  }, [flush]);

  return { schedule, flush, discard, stateOf: (docId: string): SaveState => state[docId] ?? "idle" };
}
