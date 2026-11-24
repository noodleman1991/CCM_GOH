"use client";

/**
 * Shared PDF reviewer (EmbedPDF 2.x). Read a PDF, mark it up together and
 * talk about it in the margin: highlight / underline / strike text, draw,
 * drop a note or a box, pick a colour, undo, and comment on any mark in the
 * notes panel. Marks are shared with the workspace: each browser sends only
 * the changes its person made (lib/collaboration/annotations.ts) and picks up
 * everyone else's every few seconds.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePdfiumEngine } from "@embedpdf/engines/react";
import { EmbedPDF, useDocumentState } from "@embedpdf/core/react";
import { createPluginRegistration } from "@embedpdf/core";
import { PdfAnnotationSubtype, type PdfAnnotationObject } from "@embedpdf/models";
import { DocumentManagerPluginPackage } from "@embedpdf/plugin-document-manager";
import { ViewportPluginPackage } from "@embedpdf/plugin-viewport";
import { Viewport } from "@embedpdf/plugin-viewport/react";
import { ScrollPluginPackage } from "@embedpdf/plugin-scroll";
import { Scroller, useScroll } from "@embedpdf/plugin-scroll/react";
import { RenderPluginPackage } from "@embedpdf/plugin-render";
import { RenderLayer } from "@embedpdf/plugin-render/react";
import { InteractionManagerPluginPackage } from "@embedpdf/plugin-interaction-manager";
import { GlobalPointerProvider, PagePointerProvider } from "@embedpdf/plugin-interaction-manager/react";
import { SelectionPluginPackage } from "@embedpdf/plugin-selection";
import { SelectionLayer } from "@embedpdf/plugin-selection/react";
import { HistoryPluginPackage } from "@embedpdf/plugin-history";
import { useHistoryCapability } from "@embedpdf/plugin-history/react";
import { ZoomMode, ZoomPluginPackage } from "@embedpdf/plugin-zoom";
import { useZoom } from "@embedpdf/plugin-zoom/react";
import { AnnotationPluginPackage, LockModeType, type AnnotationTool } from "@embedpdf/plugin-annotation";
import { AnnotationLayer, useAnnotation, useAnnotationCapability } from "@embedpdf/plugin-annotation/react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  ChevronDown,
  ChevronUp,
  Highlighter,
  Maximize2,
  MessageSquare,
  Minus,
  MousePointer2,
  PenLine,
  Plus,
  Redo2,
  Square,
  StickyNote,
  Strikethrough,
  Trash2,
  Underline,
  Undo2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { pdfFallbackFonts } from "@/lib/pdf/fallback-fonts";
import { RelativeTime } from "@/components/ui/relative-time";
import { loadAnnotations, saveAnnotationChanges } from "@/lib/actions/collaboration-annotations";
import {
  annotationOwner,
  fingerprint,
  reviveAnnotation,
  toStoredItems,
  withoutServerFields,
  MAX_NOTE_LENGTH,
  type StoredItem,
} from "@/lib/collaboration/annotations";

const DOC_ID = "doc";
const PDFIUM_WASM_PATH = "/vendor/pdfium.wasm";
const POLL_MS = 10_000;
const SAVE_DELAY_MS = 700;

/** Marker colours that read well over text (multiply blend) and as ink. */
const COLORS = ["#FFCD45", "#7BD389", "#7CC4F5", "#F49AC1", "#E44234"] as const;
const COLOR_NAMES = ["yellow", "green", "blue", "pink", "red"] as const;

const BROWSER_DRAWN_TOOLS = ["highlight", "underline", "strikeout", "squiggly", "ink", "inkHighlighter", "textComment", "square", "circle"];

const TOOLS = [
  { id: "highlight", icon: Highlighter, label: "highlight", colorKeys: ["color", "strokeColor"] },
  { id: "underline", icon: Underline, label: "underline", colorKeys: ["color", "strokeColor"] },
  { id: "strikeout", icon: Strikethrough, label: "strikeout", colorKeys: ["color", "strokeColor"] },
  { id: "ink", icon: PenLine, label: "pen", colorKeys: ["color", "strokeColor"] },
  { id: "textComment", icon: StickyNote, label: "note", colorKeys: ["strokeColor", "color"] },
  { id: "square", icon: Square, label: "box", colorKeys: ["strokeColor"] },
] as const;

type Viewer = { id: string; name: string } | null;
type Owner = { authorId: string | null; author: string | null };
type SaveState = "idle" | "saving" | "saved" | "error";

function kindOf(type: number): "highlight" | "underline" | "strikeout" | "drawing" | "note" | "box" | "other" {
  switch (type) {
    case PdfAnnotationSubtype.HIGHLIGHT:
      return "highlight";
    case PdfAnnotationSubtype.UNDERLINE:
      return "underline";
    case PdfAnnotationSubtype.STRIKEOUT:
    case PdfAnnotationSubtype.SQUIGGLY:
      return "strikeout";
    case PdfAnnotationSubtype.INK:
      return "drawing";
    case PdfAnnotationSubtype.TEXT:
    case PdfAnnotationSubtype.FREETEXT:
      return "note";
    case PdfAnnotationSubtype.SQUARE:
    case PdfAnnotationSubtype.CIRCLE:
      return "box";
    default:
      return "other";
  }
}

/** The text under a highlight/underline/strike (EmbedPDF keeps it in custom.text). */
function quoteOf(a: PdfAnnotationObject): string | null {
  const text = (a as unknown as { custom?: { text?: unknown } }).custom?.text;
  return typeof text === "string" && text.trim() ? text.replace(/\s+/g, " ").trim().slice(0, 300) : null;
}

function colorOf(a: PdfAnnotationObject): string {
  const r = a as unknown as { color?: string; strokeColor?: string };
  return r.color ?? r.strokeColor ?? "#FFCD45";
}

export default function PdfViewer({
  url,
  fileId,
  canAnnotate,
  canModerate = false,
  viewer = null,
}: {
  url: string;
  fileId: string;
  canAnnotate: boolean;
  /** Editors and owners may change anyone's marks. */
  canModerate?: boolean;
  viewer?: Viewer;
}) {
  const t = useTranslations("pdfReview");
  // Our own copies of the engine and its fallback fonts (scripts/vendor/copy-pdfium.mjs):
  // the default CDN is blocked by the CSP. Absolute, because the worker runs from a blob: URL.
  // Memoised: the engine restarts whenever the font config changes identity.
  const fontFallback = useMemo(() => pdfFallbackFonts(window.location.origin), []);
  const { engine, isLoading, error: engineError } = usePdfiumEngine({
    wasmUrl: `${window.location.origin}${PDFIUM_WASM_PATH}`,
    fontFallback,
  });

  const plugins = useMemo(
    () => [
      createPluginRegistration(DocumentManagerPluginPackage, { initialDocuments: [{ documentId: DOC_ID, url }] }),
      createPluginRegistration(ViewportPluginPackage, { viewportGap: 16 }),
      createPluginRegistration(ScrollPluginPackage),
      createPluginRegistration(RenderPluginPackage),
      createPluginRegistration(ZoomPluginPackage, { defaultZoomLevel: ZoomMode.FitWidth }),
      createPluginRegistration(InteractionManagerPluginPackage),
      createPluginRegistration(SelectionPluginPackage),
      createPluginRegistration(HistoryPluginPackage),
      // Always registered: marks are a shared layer, so read-only roles still
      // see them; they just can't change them (locked) and nothing is saved.
      createPluginRegistration(AnnotationPluginPackage, {
        annotationAuthor: viewer?.name,
        colorPresets: [...COLORS],
        // Draw our marks in the browser (true colours, multiply-blended over
        // the text) rather than as engine-rendered appearance images, which
        // came out as solid red highlights.
        tools: BROWSER_DRAWN_TOOLS.map((id) => ({ id, behavior: { useAppearanceStream: false } })) as unknown as AnnotationTool[],
        selectAfterCreate: true,
        locked: canAnnotate ? { type: LockModeType.None } : { type: LockModeType.All },
      }),
    ],
    [url, viewer?.name, canAnnotate]
  );

  if (engineError) {
    return (
      <div role="alert" className="flex h-[78dvh] flex-col items-center justify-center gap-1 p-6 text-center text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">{t("openFailed")}</p>
        <p className="max-w-sm">{t("openFailedHint")}</p>
      </div>
    );
  }
  if (isLoading || !engine) {
    return <div className="flex h-[78dvh] items-center justify-center text-sm text-muted-foreground">{t("loading")}</div>;
  }

  return (
    <EmbedPDF engine={engine} plugins={plugins}>
      <Reviewer fileId={fileId} canAnnotate={canAnnotate} canModerate={canModerate} viewer={viewer} />
    </EmbedPDF>
  );
}

// ─── Sharing marks with the workspace ────────────────────────────────────────

/**
 * Marks already handed to a viewer, per annotation plugin (its capability
 * object is cached per plugin). Imports wait until the document has loaded,
 * so for a while they don't show up in an export; and React can mount this
 * hook more than once against the same plugin. Either way, without this
 * record the same mark was added two or three times.
 */
const importedByPlugin = new WeakMap<object, Set<string>>();
function importedInto(capability: object): Set<string> {
  let set = importedByPlugin.get(capability);
  if (!set) importedByPlugin.set(capability, (set = new Set()));
  return set;
}

function useSharedAnnotations(fileId: string, canAnnotate: boolean) {
  const t = useTranslations("pdfReview");
  const { provides: capability } = useAnnotationCapability();
  const [owners, setOwners] = useState<Record<string, Owner>>({});
  const [saveState, setSaveState] = useState<SaveState>("idle");

  // Only the changes this person made are sent (uncommitted events); imports
  // and the PDF's own built-in marks never are.
  const dirty = useRef(new Map<string, "upsert" | "delete">());
  const lastServer = useRef(new Map<string, string>());
  const applyingRemote = useRef(false);
  const saving = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncing = useRef<Promise<void> | null>(null);

  // forDocument() returns a new object each call: keep one per capability, or
  // every render re-runs the load effect and imports the marks again.
  const scope = useMemo(() => capability?.forDocument(DOC_ID) ?? null, [capability]);

  const remember = useCallback((items: StoredItem[]) => {
    lastServer.current = new Map(items.map((it) => [it.annotation.id, fingerprint(it.annotation)]));
    setOwners(
      Object.fromEntries(items.map((it) => [it.annotation.id, { authorId: annotationOwner(it), author: it.annotation.author ?? null }]))
    );
  }, []);

  const localItems = useCallback(async (): Promise<StoredItem[]> => {
    if (!scope) return [];
    try {
      return toStoredItems(await scope.exportAnnotations().toPromise());
    } catch {
      return [];
    }
  }, [scope]);

  /** Apply the server's version locally without it counting as my edit. */
  const applyRemote = useCallback((fn: () => void) => {
    applyingRemote.current = true;
    try {
      fn();
    } finally {
      applyingRemote.current = false;
    }
  }, []);

  /**
   * Bring this view in line with the server: add marks others made, apply
   * their edits and deletions. Marks with unsaved local changes are left alone.
   * `onlyIds` restores specific marks (e.g. a change the server refused).
   */
  const syncOnce = useCallback(
    async (onlyIds?: Set<string>) => {
      if (!scope || !capability) return;
      const res = await loadAnnotations(fileId);
      if (!res.ok) return;
      const localById = new Map((await localItems()).map((it) => [it.annotation.id, it]));
      const serverById = new Map(res.items.map((it) => [it.annotation.id, it]));
      const toImport: StoredItem[] = [];
      const imported = importedInto(capability);
      applyRemote(() => {
        for (const [id, item] of serverById) {
          if ((onlyIds && !onlyIds.has(id)) || dirty.current.has(id)) continue;
          if (!localById.has(id)) {
            if (!imported.has(id)) toImport.push(item);
          }
          else if (onlyIds || fingerprint(item.annotation) !== lastServer.current.get(id)) {
            const { id: _id, ...patch } = reviveAnnotation(withoutServerFields(item.annotation));
            void _id;
            scope.updateAnnotation(item.annotation.pageIndex, id, patch as Partial<PdfAnnotationObject>);
          }
        }
        for (const id of lastServer.current.keys()) {
          if ((onlyIds && !onlyIds.has(id)) || dirty.current.has(id) || serverById.has(id)) continue;
          const mine = localById.get(id);
          if (mine) scope.deleteAnnotation(mine.annotation.pageIndex, id);
          imported.delete(id);
        }
        if (toImport.length) {
          for (const it of toImport) imported.add(it.annotation.id);
          scope.importAnnotations(toImport.map((it) => ({ annotation: reviveAnnotation(it.annotation) as unknown as PdfAnnotationObject })));
        }
      });
      remember(res.items);
    },
    [scope, capability, fileId, localItems, applyRemote, remember]
  );

  /** One sync at a time; a request made while one runs waits for it. */
  const syncFromServer = useCallback(
    async (onlyIds?: Set<string>) => {
      while (syncing.current) await syncing.current;
      const run = syncOnce(onlyIds).finally(() => {
        syncing.current = null;
      });
      syncing.current = run;
      await run;
    },
    [syncOnce]
  );

  const save = useCallback(async () => {
    if (!scope || saving.current || dirty.current.size === 0) return;
    saving.current = true;
    setSaveState("saving");
    const batch = new Map(dirty.current);
    dirty.current.clear();
    const present = new Map((await localItems()).map((it) => [it.annotation.id, it]));
    const upserts: StoredItem[] = [];
    const deletes: string[] = [];
    for (const [id, kind] of batch) {
      const item = present.get(id);
      if (kind === "upsert" && item) upserts.push(item);
      else deletes.push(id);
    }
    const res = await saveAnnotationChanges(fileId, { upserts, deletes });
    saving.current = false;
    if (!res.ok) {
      for (const [id, kind] of batch) if (!dirty.current.has(id)) dirty.current.set(id, kind);
      setSaveState("error");
      toast.error(res.error || t("saveFailed"));
      return;
    }
    remember(res.items);
    setSaveState("saved");
    if (res.rejected.length) {
      toast.message(t("notYours"));
      await syncFromServer(new Set(res.rejected));
    }
    if (dirty.current.size) timer.current = setTimeout(() => void saveRef.current(), SAVE_DELAY_MS);
  }, [scope, fileId, localItems, remember, syncFromServer, t]);
  const saveRef = useRef(save);
  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  // Load once per document, then follow everyone else's changes. The first
  // load goes through the same sync, so nothing already shown is added twice.
  useEffect(() => {
    if (!scope) return;
    void syncFromServer();
    const poll = setInterval(() => {
      if (document.visibilityState === "visible" && !saving.current && dirty.current.size === 0) void syncFromServer();
    }, POLL_MS);
    return () => clearInterval(poll);
  }, [scope, syncFromServer]);

  useEffect(() => {
    if (!capability || !canAnnotate) return;
    return capability.onAnnotationEvent((e) => {
      if (e.type === "loaded" || e.committed || applyingRemote.current) return;
      dirty.current.set(e.annotation.id, e.type === "delete" ? "delete" : "upsert");
      setSaveState("saving");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => void saveRef.current(), SAVE_DELAY_MS);
    });
  }, [capability, canAnnotate]);

  // Don't lose a mark made just before closing.
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (dirty.current.size) void saveRef.current();
    },
    []
  );

  return { owners, saveState };
}

// ─── The reviewer ────────────────────────────────────────────────────────────

function Reviewer({
  fileId,
  canAnnotate,
  canModerate,
  viewer,
}: {
  fileId: string;
  canAnnotate: boolean;
  canModerate: boolean;
  viewer: Viewer;
}) {
  const t = useTranslations("pdfReview");
  const { state, provides: annotations } = useAnnotation(DOC_ID);
  const { provides: annotationCap } = useAnnotationCapability();
  const { state: scrollState, provides: scroll } = useScroll(DOC_ID);
  const { state: zoomState, provides: zoom } = useZoom(DOC_ID);
  const { provides: history } = useHistoryCapability();
  const docState = useDocumentState(DOC_ID);
  // useScroll only learns the page count on the first page change.
  const totalPages = docState?.document?.pageCount ?? scrollState.totalPages ?? 1;
  const currentPage = Math.min(Math.max(scrollState.currentPage || 1, 1), Math.max(totalPages, 1));
  const { owners, saveState } = useSharedAnnotations(fileId, canAnnotate);
  const [color, setColor] = useState<string>(COLORS[0]);
  const [panelOpen, setPanelOpen] = useState(true);
  const [focusNote, setFocusNote] = useState<string | null>(null);
  const [undoState, setUndoState] = useState({ canUndo: false, canRedo: false });

  const activeTool = state.activeToolId;
  const marks = useMemo(
    () =>
      Object.values(state.byUid)
        .map((ta) => ta.object)
        .filter((a) => a && kindOf(a.type) !== "other")
        .sort((a, b) => a.pageIndex - b.pageIndex || a.rect.origin.y - b.rect.origin.y || a.rect.origin.x - b.rect.origin.x),
    [state.byUid]
  );
  const selectedId = state.selectedUid ? state.byUid[state.selectedUid]?.object.id ?? null : null;

  const mayChange = useCallback(
    (id: string) => {
      if (!canAnnotate) return false;
      const owner = owners[id]?.authorId ?? null;
      return canModerate || !owner || owner === viewer?.id;
    },
    [canAnnotate, canModerate, owners, viewer?.id]
  );

  // Undo / redo availability.
  useEffect(() => {
    if (!history) return;
    const scope = history.forDocument(DOC_ID);
    const sync = () => setUndoState({ canUndo: scope.canUndo(), canRedo: scope.canRedo() });
    sync();
    return scope.onHistoryChange(sync);
  }, [history]);

  // A new mark opens its comment box (like commenting in a doc).
  useEffect(() => {
    if (!annotationCap || !canAnnotate) return;
    return annotationCap.onAnnotationEvent((e) => {
      if (e.type !== "create" || e.committed) return;
      // A sticky note is nothing without its text; other marks offer the box
      // too, except on touch screens where it would pop the keyboard up after
      // every highlight.
      const isNote = e.annotation.type === PdfAnnotationSubtype.TEXT;
      if (!isNote && window.matchMedia("(pointer: coarse)").matches) return;
      setPanelOpen(true);
      setFocusNote(e.annotation.id);
    });
  }, [annotationCap, canAnnotate]);

  // Esc puts the tool down.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeTool) annotations?.setActiveTool(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTool, annotations]);

  const pickTool = (id: string | null) => {
    if (!annotations || !annotationCap) return;
    const next = activeTool === id ? null : id;
    if (next) {
      const tool = TOOLS.find((x) => x.id === next);
      if (tool) annotationCap.setToolDefaults(next, Object.fromEntries(tool.colorKeys.map((k) => [k, color])));
    }
    annotations.setActiveTool(next);
  };

  const pickColor = (c: string) => {
    setColor(c);
    if (!annotationCap) return;
    for (const tool of TOOLS) annotationCap.setToolDefaults(tool.id, Object.fromEntries(tool.colorKeys.map((k) => [k, c])));
  };

  const goTo = (a: PdfAnnotationObject) => {
    scroll?.scrollToPage({
      pageNumber: a.pageIndex + 1,
      pageCoordinates: { x: a.rect.origin.x, y: Math.max(0, a.rect.origin.y - 40) },
      behavior: "smooth",
    });
    annotations?.selectAnnotation(a.pageIndex, a.id);
  };

  const recolor = (a: PdfAnnotationObject, c: string) => {
    const keys = a.type === PdfAnnotationSubtype.SQUARE || a.type === PdfAnnotationSubtype.TEXT ? ["strokeColor", "color"] : ["color", "strokeColor"];
    annotations?.updateAnnotation(a.pageIndex, a.id, Object.fromEntries(keys.map((k) => [k, c])) as Partial<PdfAnnotationObject>);
  };

  const zoomPct = Math.round((zoomState?.currentZoomLevel ?? 1) * 100);

  return (
    <div className="flex h-[78dvh] flex-col">
      {/* Toolbar: one row on wider screens; on phones the marking tools get
          their own scrollable row above page, zoom and notes. */}
      <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 border-b bg-background px-2 py-1.5 sm:flex-nowrap">
        <div className="flex w-full min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none] sm:w-auto sm:flex-1">
        {canAnnotate ? (
          <>
            <ToolButton label={t("tools.select")} active={!activeTool} onClick={() => pickTool(null)}>
              <MousePointer2 className="size-4" />
            </ToolButton>
            {TOOLS.map((tool) => (
              <ToolButton key={tool.id} label={t(`tools.${tool.label}`)} active={activeTool === tool.id} onClick={() => pickTool(tool.id)}>
                <tool.icon className="size-4" />
              </ToolButton>
            ))}
            <span className="mx-1 h-5 w-px shrink-0 bg-border" aria-hidden />
            <div role="radiogroup" aria-label={t("colorLabel")} className="flex shrink-0 items-center gap-1">
              {COLORS.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={color === c}
                  aria-label={t(`colors.${COLOR_NAMES[i]}`)}
                  onClick={() => pickColor(c)}
                  className={cn("size-5 shrink-0 rounded-full border border-black/10 transition-transform", color === c && "scale-110 ring-2 ring-ccm-midnight ring-offset-1")}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <span className="mx-1 h-5 w-px shrink-0 bg-border" aria-hidden />
            <ToolButton label={t("undo")} disabled={!undoState.canUndo} onClick={() => history?.forDocument(DOC_ID).undo()}>
              <Undo2 className="size-4 rtl:-scale-x-100" />
            </ToolButton>
            <ToolButton label={t("redo")} disabled={!undoState.canRedo} onClick={() => history?.forDocument(DOC_ID).redo()}>
              <Redo2 className="size-4 rtl:-scale-x-100" />
            </ToolButton>
            <span className="ms-1 shrink-0 text-xs text-muted-foreground" aria-live="polite">
              {saveState === "saving" ? t("saving") : saveState === "saved" ? t("saved") : saveState === "error" ? t("notSaved") : ""}
            </span>
          </>
        ) : (
          <span className="shrink-0 px-2 text-xs text-muted-foreground">{t("viewOnly")}</span>
        )}

        </div>

        <div className="flex w-full shrink-0 items-center gap-0.5 text-xs tabular-nums text-muted-foreground sm:w-auto">
          <ToolButton
            label={t("prevPage")}
            className="hidden sm:grid"
            disabled={currentPage <= 1}
            onClick={() => scroll?.scrollToPage({ pageNumber: currentPage - 1, behavior: "smooth" })}
          >
            <ChevronUp className="size-4" />
          </ToolButton>
          <span className="min-w-14 text-center">{t("pageOf", { page: currentPage, total: totalPages })}</span>
          <ToolButton
            label={t("nextPage")}
            className="hidden sm:grid"
            disabled={currentPage >= totalPages}
            onClick={() => scroll?.scrollToPage({ pageNumber: currentPage + 1, behavior: "smooth" })}
          >
            <ChevronDown className="size-4" />
          </ToolButton>
          <span className="mx-1 h-5 w-px bg-border" aria-hidden />
          <ToolButton label={t("zoomOut")} onClick={() => zoom?.zoomOut()}>
            <Minus className="size-4" />
          </ToolButton>
          <span className="w-10 text-center">{zoomPct}%</span>
          <ToolButton label={t("zoomIn")} onClick={() => zoom?.zoomIn()}>
            <Plus className="size-4" />
          </ToolButton>
          <ToolButton label={t("fitWidth")} onClick={() => zoom?.requestZoom(ZoomMode.FitWidth)}>
            <Maximize2 className="size-4" />
          </ToolButton>
          <span className="flex-1 sm:mx-1 sm:h-5 sm:w-px sm:flex-none sm:bg-border" aria-hidden />
          <button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            aria-pressed={panelOpen}
            className={cn(
              "flex h-8 items-center gap-1.5 rounded-md px-2 font-body text-xs font-medium transition-colors",
              panelOpen ? "bg-ccm-water/15 text-ccm-midnight" : "hover:bg-muted"
            )}
          >
            <MessageSquare className="size-4" aria-hidden />
            {t("notes")}
            {marks.length > 0 && <span className="rounded-full bg-background px-1.5 tabular-nums">{marks.length}</span>}
          </button>
        </div>
      </div>

      {/* Pages + notes */}
      <div className="relative flex min-h-0 flex-1">
        <div className="relative min-w-0 flex-1 bg-muted">
          {docState?.status !== "loaded" && (
            <div className="absolute inset-0 z-[1] grid place-items-center p-6 text-center text-sm text-muted-foreground" role={docState?.status === "error" ? "alert" : "status"}>
              {docState?.status === "error" ? (
                <div className="max-w-sm space-y-1">
                  <p className="font-semibold text-foreground">{t("openFailed")}</p>
                  <p>{t("openFailedHint")}</p>
                </div>
              ) : (
                t("loading")
              )}
            </div>
          )}
          <GlobalPointerProvider documentId={DOC_ID}>
            <Viewport documentId={DOC_ID} className="h-full w-full">
              <Scroller
                documentId={DOC_ID}
                renderPage={({ pageIndex }) => (
                  <PagePointerProvider documentId={DOC_ID} pageIndex={pageIndex} className="shadow-sm">
                    <RenderLayer documentId={DOC_ID} pageIndex={pageIndex} style={{ pointerEvents: "none" }} />
                    <SelectionLayer documentId={DOC_ID} pageIndex={pageIndex} />
                    <AnnotationLayer
                      documentId={DOC_ID}
                      pageIndex={pageIndex}
                      selectionOutline={{ color: "#2f6f9f" }}
                      selectionMenu={({ selected, menuWrapperProps, rect, placement, context }) => {
                        if (!selected || context.type !== "annotation") return null;
                        const a = context.annotation.object;
                        const editable = mayChange(a.id);
                        return (
                          <div {...menuWrapperProps}>
                            <div
                              className="pointer-events-auto absolute flex items-center gap-1 rounded-lg border bg-background p-1 shadow-lg"
                              style={{ left: 0, top: placement.suggestTop ? -44 : rect.size.height + 8 }}
                              onPointerDown={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setPanelOpen(true);
                                  setFocusNote(a.id);
                                }}
                                className="flex h-7 items-center gap-1 rounded-md px-2 font-body text-xs font-semibold hover:bg-muted"
                              >
                                <MessageSquare className="size-3.5" aria-hidden />
                                {t("comment")}
                              </button>
                              {editable &&
                                COLORS.map((c, i) => (
                                  <button
                                    key={c}
                                    type="button"
                                    aria-label={t(`colors.${COLOR_NAMES[i]}`)}
                                    onClick={() => recolor(a, c)}
                                    className="size-4 shrink-0 rounded-full border border-black/10"
                                    style={{ backgroundColor: c }}
                                  />
                                ))}
                              {editable && (
                                <button
                                  type="button"
                                  aria-label={t("delete")}
                                  onClick={() => annotations?.deleteAnnotation(a.pageIndex, a.id)}
                                  className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"
                                >
                                  <Trash2 className="size-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      }}
                    />
                  </PagePointerProvider>
                )}
              />
            </Viewport>
          </GlobalPointerProvider>
        </div>

        {panelOpen && (
          <NotesPanel
            marks={marks}
            owners={owners}
            selectedId={selectedId}
            focusNote={focusNote}
            onFocused={() => setFocusNote(null)}
            canAnnotate={canAnnotate}
            mayChange={mayChange}
            viewerId={viewer?.id ?? null}
            onGo={goTo}
            onComment={(a, contents) => annotations?.updateAnnotation(a.pageIndex, a.id, { contents } as Partial<PdfAnnotationObject>)}
            onDelete={(a) => annotations?.deleteAnnotation(a.pageIndex, a.id)}
            onClose={() => setPanelOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

function ToolButton({
  label,
  active,
  disabled,
  onClick,
  className,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40",
        active && "bg-ccm-water/15 text-ccm-midnight",
        className
      )}
    >
      {children}
    </button>
  );
}

// ─── Notes panel ─────────────────────────────────────────────────────────────

function NotesPanel({
  marks,
  owners,
  selectedId,
  focusNote,
  onFocused,
  canAnnotate,
  mayChange,
  viewerId,
  onGo,
  onComment,
  onDelete,
  onClose,
}: {
  marks: PdfAnnotationObject[];
  owners: Record<string, Owner>;
  selectedId: string | null;
  focusNote: string | null;
  onFocused: () => void;
  canAnnotate: boolean;
  mayChange: (id: string) => boolean;
  viewerId: string | null;
  onGo: (a: PdfAnnotationObject) => void;
  onComment: (a: PdfAnnotationObject, contents: string) => void;
  onDelete: (a: PdfAnnotationObject) => void;
  onClose: () => void;
}) {
  const t = useTranslations("pdfReview");

  useEffect(() => {
    if (!selectedId) return;
    document.getElementById(`pdf-note-${selectedId}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [selectedId]);

  return (
    <aside
      aria-label={t("notes")}
      className="absolute inset-y-0 end-0 z-10 flex w-[88%] max-w-sm flex-col border-s bg-background shadow-xl sm:static sm:w-80 sm:shadow-none"
    >
      <div className="flex items-center justify-between border-b px-3 py-2">
        <h3 className="text-sm font-semibold text-ccm-midnight">
          {t("notes")} {marks.length > 0 && <span className="font-normal text-muted-foreground">· {marks.length}</span>}
        </h3>
        <button type="button" onClick={onClose} aria-label={t("closeNotes")} className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted">
          <X className="size-4" />
        </button>
      </div>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
        {marks.length === 0 && (
          <p className="rounded-xl border border-dashed p-4 text-sm leading-relaxed text-muted-foreground">
            {canAnnotate ? t("emptyHint") : t("empty")}
          </p>
        )}
        {marks.map((a, i) => {
          const header =
            i === 0 || marks[i - 1].pageIndex !== a.pageIndex ? (
              <p key={`p-${a.pageIndex}`} className="pt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground first:pt-0">
                {t("page", { page: a.pageIndex + 1 })}
              </p>
            ) : null;
          const owner = owners[a.id];
          const quote = quoteOf(a);
          const author = owner?.authorId && owner.authorId === viewerId ? t("you") : owner?.author ?? a.author ?? null;
          const when = (a as unknown as { modified?: Date | string; created?: Date | string }).modified ?? (a as unknown as { created?: Date | string }).created;
          return (
            <div key={a.id}>
              {header}
              <div
                id={`pdf-note-${a.id}`}
                className={cn(
                  "space-y-2 rounded-xl border bg-background p-3 transition-shadow",
                  selectedId === a.id ? "border-ccm-water/70 shadow-md" : "hover:shadow-sm"
                )}
              >
                <button type="button" onClick={() => onGo(a)} className="flex w-full items-center gap-2 text-start font-body text-xs font-normal">
                  <span className="size-3 shrink-0 rounded-full border border-black/10" style={{ backgroundColor: colorOf(a) }} aria-hidden />
                  <span className="font-semibold text-foreground">{t(`kinds.${kindOf(a.type)}`)}</span>
                  {author && (
                    <span className="min-w-0 truncate text-muted-foreground">
                      · <bdi>{author}</bdi>
                    </span>
                  )}
                  {when && (
                    <span className="ms-auto shrink-0 text-muted-foreground">
                      <RelativeTime date={new Date(when).toISOString()} />
                    </span>
                  )}
                </button>
                {quote && (
                  <p dir="auto" className="line-clamp-3 border-s-2 ps-2 text-xs italic text-muted-foreground" style={{ borderColor: colorOf(a) }}>
                    {quote}
                  </p>
                )}
                <NoteText
                  key={`${a.id}:${a.contents ?? ""}`}
                  initial={a.contents ?? ""}
                  editable={mayChange(a.id)}
                  autoFocus={focusNote === a.id}
                  onFocused={onFocused}
                  onSave={(v) => onComment(a, v)}
                  onDelete={mayChange(a.id) ? () => onDelete(a) : undefined}
                />
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function NoteText({
  initial,
  editable,
  autoFocus,
  onFocused,
  onSave,
  onDelete,
}: {
  initial: string;
  editable: boolean;
  autoFocus: boolean;
  onFocused: () => void;
  onSave: (v: string) => void;
  onDelete?: () => void;
}) {
  const t = useTranslations("pdfReview");
  const [val, setVal] = useState(initial);
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (!autoFocus) return;
    // After the viewer finishes its own pointer handling (it moves focus).
    const id = window.setTimeout(() => {
      ref.current?.focus({ preventScroll: false });
      onFocused();
    }, 120);
    return () => window.clearTimeout(id);
  }, [autoFocus, onFocused]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, 36)}px`;
  }, [val]);
  const commit = () => {
    if (val.trim() !== initial.trim()) onSave(val.trim());
  };

  if (!editable) {
    return initial ? (
      <p dir="auto" className="whitespace-pre-wrap break-words text-sm">
        {initial}
      </p>
    ) : null;
  }
  return (
    <div className="flex items-start gap-1">
      <textarea
        ref={ref}
        dir="auto"
        rows={1}
        value={val}
        maxLength={MAX_NOTE_LENGTH}
        placeholder={t("commentPlaceholder")}
        aria-label={t("comment")}
        onChange={(e) => setVal(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            e.currentTarget.blur();
          }
          if (e.key === "Escape") {
            setVal(initial);
            e.currentTarget.blur();
          }
        }}
        className="min-w-0 flex-1 resize-none rounded-lg border bg-muted/30 px-2.5 py-1.5 text-sm outline-none focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-ccm-water/40"
      />
      {onDelete && (
        <button type="button" onClick={onDelete} aria-label={t("delete")} className="mt-1 grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive">
          <Trash2 className="size-3.5" />
        </button>
      )}
    </div>
  );
}
