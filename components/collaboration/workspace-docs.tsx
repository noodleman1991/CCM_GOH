"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { useTranslations } from "next-intl";
import useSWR from "swr";
import { toast } from "sonner";
import type { Editor } from "@tiptap/react";
import { ArrowLeft, Plus, FileText, Trash2, Check, Loader2, AlertCircle, MessageSquare, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InlineText } from "@/components/ui/inline-text";
import { RelativeTime } from "@/components/ui/relative-time";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { renameDoc, updateDocContent, deleteDoc } from "@/lib/actions/docs";
import { postComment } from "@/lib/actions/comments";
import { docCommentIds, docCommentQuote, docPlainText, docTitle, type TiptapDoc } from "@/lib/collaboration/doc-content";
import { LIMITS } from "@/lib/validation/limits";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { DocEditor, toEditorDoc } from "./doc-editor/doc-editor";
import { DocComments, useDocComments } from "./doc-editor/doc-comments";
import type { MentionCandidate } from "./doc-editor/menus";
import { WorkspaceEmptyState } from "./workspace-empty-state";
import { ConfirmDialog } from "./confirm-dialog";
import { useDocAutosave, type SaveState } from "./use-doc-autosave";

type Doc = { id: string; title: string; content: unknown; updatedAt: string };
type RemoteDoc = { id: string; title: string; content: unknown; updatedAt: string };

const POLL_MS = 8000;

/**
 * Workspace documents. The list shows each doc's opening lines; an open doc
 * is a wide writing canvas with a comments rail (a drawer on small screens).
 * - Editors write; commenters select text to comment; viewers read.
 * - Autosave can't drop an edit; a teammate's save shows up within seconds,
 *   and if you were both writing you choose "load theirs" or "keep mine".
 * - The open doc lives in the URL (?tab=docs&doc=…).
 */
export function WorkspaceDocs({
  collaborationId,
  docs,
  setDocs,
  onNewDoc,
  canEdit,
  canComment,
  members,
  openDocId,
  onOpenDoc,
}: {
  collaborationId: string;
  /** Owned by the workspace (its side panel lists them too). */
  docs: Doc[];
  setDocs: Dispatch<SetStateAction<Doc[]>>;
  /** Creates a doc and opens it (shared with the side panel's +). */
  onNewDoc: () => Promise<void>;
  canEdit: boolean;
  canComment: boolean;
  members: MentionCandidate[];
  openDocId: string | null;
  onOpenDoc: (docId: string | null, opts?: { replace?: boolean }) => void;
}) {
  const t = useTranslations("docs");
  const tc = useTranslations("collaboration");
  const [deleting, setDeleting] = useState<Doc | null>(null);
  /** The version each doc's editor started from (conflict detection). */
  const base = useRef(new Map<string, string>(docs.map((d) => [d.id, d.updatedAt])));
  // A doc created from the side panel starts from its creation version.
  useEffect(() => {
    for (const d of docs) if (!base.current.has(d.id)) base.current.set(d.id, d.updatedAt);
  }, [docs]);
  const [conflict, setConflict] = useState<string | null>(null);

  const autosave = useDocAutosave(
    useCallback(
      async (docId: string, content: unknown) => {
        const res = await updateDocContent(collaborationId, docId, content, base.current.get(docId) ?? null);
        if (res.ok) {
          base.current.set(docId, res.updatedAt);
          setDocs((d) => d.map((x) => (x.id === docId ? { ...x, content, updatedAt: res.updatedAt } : x)));
        } else if (res.conflict) {
          setConflict(docId);
        }
        return res;
      },
      [collaborationId, setDocs]
    )
  );

  const open = docs.find((d) => d.id === openDocId) ?? null;

  const openDoc = async (docId: string | null) => {
    if (openDocId) await autosave.flush(openDocId);
    setConflict(null);
    onOpenDoc(docId);
  };

  const create = async () => {
    if (openDocId) await autosave.flush(openDocId);
    setConflict(null);
    await onNewDoc();
  };

  const rename = async (docId: string, title: string) => {
    const prev = docs.find((d) => d.id === docId)?.title ?? "";
    setDocs((d) => d.map((x) => (x.id === docId ? { ...x, title } : x)));
    const res = await renameDoc(collaborationId, docId, title);
    if (!res.ok) {
      setDocs((d) => d.map((x) => (x.id === docId ? { ...x, title: prev } : x)));
      toast.error(res.error);
    }
  };

  const remove = async (doc: Doc) => {
    autosave.discard(doc.id);
    const res = await deleteDoc(collaborationId, doc.id);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setDocs((d) => d.filter((x) => x.id !== doc.id));
    if (openDocId === doc.id) onOpenDoc(null, { replace: true });
    toast.success(t("deleted", { title: doc.title || t("untitled") }));
  };

  const deleteDialog = (
    <ConfirmDialog
      open={!!deleting}
      onOpenChange={(o) => !o && setDeleting(null)}
      title={t("deleteTitle", { title: deleting?.title || t("untitled") })}
      body={t("deleteBody")}
      confirmLabel={t("deleteDoc")}
      onConfirm={async () => {
        if (deleting) await remove(deleting);
      }}
    />
  );

  if (openDocId) {
    if (!open) {
      return (
        <div className="space-y-4">
          <Button variant="ghost" size="sm" onClick={() => openDoc(null)}>
            <ArrowLeft className="me-2 size-4 rtl:-scale-x-100" />
            {t("backToDocs")}
          </Button>
          <p className="text-sm text-muted-foreground">{t("docGone")}</p>
        </div>
      );
    }
    return (
      <>
        <OpenDoc
          key={open.id}
          collaborationId={collaborationId}
          doc={open}
          canEdit={canEdit}
          canComment={canComment}
          members={members}
          saveState={autosave.stateOf(open.id)}
          conflict={conflict === open.id}
          baseOf={() => base.current.get(open.id) ?? null}
          onBack={() => openDoc(null)}
          onDelete={() => setDeleting(open)}
          onRename={(title) => rename(open.id, title)}
          onChange={(json) => autosave.schedule(open.id, json)}
          onFlush={() => autosave.flush(open.id)}
          onRemote={(remote) => {
            base.current.set(remote.id, remote.updatedAt);
            setDocs((d) => d.map((x) => (x.id === remote.id ? { ...x, ...remote, title: docTitle(remote.title) } : x)));
          }}
          onLoadTheirs={(remote) => {
            autosave.discard(remote.id);
            base.current.set(remote.id, remote.updatedAt);
            setDocs((d) => d.map((x) => (x.id === remote.id ? { ...x, ...remote, title: docTitle(remote.title) } : x)));
            setConflict(null);
          }}
          onKeepMine={async () => {
            // Write over theirs: drop the base so the save is unconditional.
            base.current.delete(open.id);
            setConflict(null);
            await autosave.flush(open.id);
          }}
        />
        {deleteDialog}
      </>
    );
  }

  if (docs.length === 0) {
    return (
      <WorkspaceEmptyState
        icon={FileText}
        title={tc("emptyState.docsTitle")}
        body={tc("emptyState.docsBody")}
        action={
          canEdit ? (
            <Button variant="outline" onClick={create} className="gap-2">
              <Plus className="size-4" />
              {t("newDoc")}
            </Button>
          ) : undefined
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      {canEdit && (
        <div className="flex justify-end">
          <Button onClick={create} className="gap-2">
            <Plus className="size-4" />
            {t("newDoc")}
          </Button>
        </div>
      )}
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {docs.map((d) => {
          const preview = docPlainText(toEditorDoc(d.content), 160);
          const comments = docCommentIds(toEditorDoc(d.content)).length;
          return (
            <li key={d.id} className="group relative">
              <button
                onClick={() => openDoc(d.id)}
                className="flex h-full w-full flex-col gap-2 rounded-xl border bg-background p-4 text-start transition-shadow hover:border-ccm-water/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/50"
              >
                <span className="flex items-center gap-2 pe-8">
                  <FileText className="size-4 shrink-0 text-ccm-sea" aria-hidden="true" />
                  <span className="truncate font-semibold text-ccm-midnight">
                    <bdi>{d.title || t("untitled")}</bdi>
                  </span>
                </span>
                <span className={cn("line-clamp-3 text-sm", preview ? "text-muted-foreground" : "italic text-muted-foreground/70")}>
                  <bdi>{preview || t("emptyDoc")}</bdi>
                </span>
                <span className="mt-auto flex items-center gap-3 pt-1 text-xs text-muted-foreground">
                  <span>
                    {t("edited")} <RelativeTime date={d.updatedAt} />
                  </span>
                  {comments > 0 && (
                    <span className="flex items-center gap-1" aria-label={t("openComments", { count: comments })}>
                      <MessageSquare className="size-3.5" aria-hidden /> {comments}
                    </span>
                  )}
                </span>
              </button>
              {canEdit && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute end-2 top-2 size-8 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                  onClick={() => setDeleting(d)}
                  aria-label={t("deleteDoc")}
                >
                  <Trash2 className="size-3.5" />
                </Button>
              )}
            </li>
          );
        })}
      </ul>
      {deleteDialog}
    </div>
  );
}

/** One open doc: header, title, editor, comments rail, live refresh. */
function OpenDoc({
  collaborationId,
  doc,
  canEdit,
  canComment,
  members,
  saveState,
  conflict,
  baseOf,
  onBack,
  onDelete,
  onRename,
  onChange,
  onFlush,
  onRemote,
  onLoadTheirs,
  onKeepMine,
}: {
  collaborationId: string;
  doc: Doc;
  canEdit: boolean;
  canComment: boolean;
  members: MentionCandidate[];
  saveState: SaveState;
  conflict: boolean;
  baseOf: () => string | null;
  onBack: () => void;
  onDelete: () => void;
  onRename: (title: string) => void;
  onChange: (json: TiptapDoc) => void;
  onFlush: () => Promise<void>;
  onRemote: (remote: RemoteDoc) => void;
  onLoadTheirs: (remote: RemoteDoc) => void;
  onKeepMine: () => Promise<void>;
}) {
  const t = useTranslations("docs");
  const te = useTranslations("docEditor");
  const editorRef = useRef<Editor | null>(null);
  const [json, setJson] = useState<TiptapDoc>(() => toEditorDoc(doc.content));
  const [activeComment, setActiveComment] = useState<string | null>(null);
  const [pending, setPending] = useState<{ from: number; to: number; quote: string } | null>(null);
  const [drawerOpen, setDrawer] = useState(false);
  // At xl the rail sits beside the page, so the drawer never opens there.
  const wide = useMediaQuery("(min-width: 1280px)");
  const drawer = drawerOpen && !wide;
  const { threads, mutate: refreshComments } = useDocComments(doc.id);
  const writable = canEdit || canComment;

  const anchoredIds = useMemo(() => docCommentIds(json), [json]);
  const quotes = useMemo(
    () => Object.fromEntries(anchoredIds.map((id) => [id, docCommentQuote(json, id)])),
    [anchoredIds, json]
  );

  // ── Live refresh: pick up a teammate's save within seconds ────────────────
  const { data: remote } = useSWR<RemoteDoc>(
    `/api/collaborations/${collaborationId}/docs/${doc.id}`,
    (url: string) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))),
    { refreshInterval: POLL_MS, revalidateOnFocus: true, dedupingInterval: 2000 }
  );
  const [theirs, setTheirs] = useState<RemoteDoc | null>(null);
  useEffect(() => {
    if (!remote) return;
    const known = baseOf();
    if (known && new Date(remote.updatedAt).getTime() <= new Date(known).getTime()) return;
    if (saveState === "saving") return; // our own save may be landing; next poll decides
    const editor = editorRef.current;
    if (saveState === "unsaved" || saveState === "error") {
      setTheirs(remote); // both writing → let the person choose
      return;
    }
    if (editor) {
      const { from } = editor.state.selection;
      editor.commands.setContent(toEditorDoc(remote.content), { emitUpdate: false });
      const end = editor.state.doc.content.size;
      editor.commands.setTextSelection(Math.min(from, Math.max(1, end - 1)));
      setJson(toEditorDoc(remote.content));
    }
    onRemote(remote);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- react to new remote versions only
  }, [remote]);
  // A save that hit a conflict: fetch theirs for the banner.
  useEffect(() => {
    if (!conflict) return;
    void fetch(`/api/collaborations/${collaborationId}/docs/${doc.id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((r: RemoteDoc | null) => r && setTheirs(r));
  }, [conflict, collaborationId, doc.id]);

  const showConflict = !!theirs && (conflict || saveState === "unsaved" || saveState === "error");

  // ── Comments ───────────────────────────────────────────────────────────────
  const requestComment = (sel: { from: number; to: number; quote: string }) => {
    setPending(sel);
    setActiveComment(null);
    setDrawer(true);
  };
  const createComment = async (body: string) => {
    if (!pending) return false;
    const res = await postComment({ targetType: "collaborationDoc", targetId: doc.id, body });
    if (!res.ok) {
      toast.error(res.error);
      return false;
    }
    const editor = editorRef.current;
    if (editor) {
      const end = editor.state.doc.content.size;
      editor
        .chain()
        .setTextSelection({ from: Math.min(pending.from, end), to: Math.min(pending.to, end) })
        .setComment(res.id)
        .setTextSelection(Math.min(pending.to, end)) // collapse: the bar closes
        .run();
    }
    setPending(null);
    setActiveComment(res.id);
    await onFlush();
    void refreshComments();
    if (res.held) toast.message(te("heldForReview"));
    return true;
  };
  const resolve = async (id: string) => {
    editorRef.current?.commands.unsetComment(id);
    setActiveComment(null);
    await onFlush();
    toast.success(te("resolved"));
  };
  const activate = (id: string) => {
    setActiveComment(id);
    const el = document.querySelector(`.doc-editor mark.doc-comment[data-comment-id="${CSS.escape(id)}"]`);
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const rail = (
    <DocComments
      docId={doc.id}
      threads={threads}
      anchoredIds={anchoredIds}
      quotes={quotes}
      activeId={activeComment}
      onActivate={activate}
      pending={pending ? { quote: pending.quote } : null}
      onCreate={createComment}
      onCancelPending={() => setPending(null)}
      onResolve={resolve}
      canComment={canComment}
      canResolve={canComment}
      onChanged={() => void refreshComments()}
    />
  );

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="min-w-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          {/* Wide screens have the side panel and the trail for this. */}
          <Button variant="ghost" size="sm" className="-ms-2 lg:hidden" onClick={onBack}>
            <ArrowLeft className="me-2 size-4 rtl:-scale-x-100" />
            {t("backToDocs")}
          </Button>
          <div className="ms-auto flex items-center gap-1.5">
            {writable && !showConflict && <SaveIndicator state={saveState} onRetry={() => void onFlush()} />}
            {!writable && (
              <span className="text-xs text-muted-foreground">
                {t("edited")} <RelativeTime date={doc.updatedAt} />
              </span>
            )}
            <Button variant="outline" size="sm" className="gap-1.5 xl:hidden" onClick={() => setDrawer(true)}>
              <MessageSquare className="size-4" aria-hidden />
              {anchoredIds.length > 0 ? anchoredIds.length : te("comments")}
            </Button>
            {canEdit && (
              <Button variant="ghost" size="icon" className="size-8" onClick={onDelete} aria-label={t("deleteDoc")}>
                <Trash2 className="size-4" />
              </Button>
            )}
          </div>
        </div>

        {showConflict && theirs && (
          <div role="alert" className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-ccm-amber/60 bg-ccm-amber/10 p-3 text-sm">
            <RefreshCw className="size-4 shrink-0 text-ccm-amber" aria-hidden />
            <p className="min-w-0 flex-1">
              {te("conflict")} <RelativeTime date={theirs.updatedAt} />
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const editor = editorRef.current;
                  editor?.commands.setContent(toEditorDoc(theirs.content), { emitUpdate: false });
                  setJson(toEditorDoc(theirs.content));
                  onLoadTheirs(theirs);
                  setTheirs(null);
                }}
              >
                {te("loadTheirs")}
              </Button>
              <Button
                size="sm"
                onClick={async () => {
                  setTheirs(null);
                  await onKeepMine();
                }}
              >
                {te("keepMine")}
              </Button>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-3xl">
          <InlineText
            maxLength={LIMITS.collaboration.doc}
            value={doc.title}
            onCommit={onRename}
            canEdit={canEdit}
            as="h1"
            placeholder={t("untitled")}
            className="mb-4 font-heading text-3xl font-bold text-ccm-midnight sm:text-4xl"
            inputClassName="font-heading text-3xl font-bold sm:text-4xl"
          />
          {canEdit && json.content?.length === 0 && (
            <p className="mb-2 text-sm text-muted-foreground">{te("firstTimeHint")}</p>
          )}
          <DocEditor
            content={doc.content}
            editable={canEdit}
            collaborationId={collaborationId}
            members={members}
            onReady={(e) => {
              editorRef.current = e;
            }}
            onChange={
              writable
                ? (next) => {
                    setJson(next);
                    onChange(next);
                  }
                : undefined
            }
            onCommentRequest={canComment ? requestComment : undefined}
            onCommentClick={(id) => {
              setActiveComment(id);
              setDrawer(true);
            }}
            activeCommentId={activeComment}
          />
        </div>
      </div>

      {/* Comments: a rail beside the page on wide screens, a drawer otherwise. */}
      <div className="hidden xl:block">
        <div className="sticky top-16 h-[calc(100svh-5rem)]">{rail}</div>
      </div>
      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="right" className="w-full p-4 sm:max-w-md xl:hidden">
          <SheetTitle className="sr-only">{te("comments")}</SheetTitle>
          <div className="h-full pt-6">{rail}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

/** "Saving… / Saved / Couldn't save — retry", so people trust the autosave. */
export function SaveIndicator({ state, onRetry }: { state: SaveState; onRetry: () => void }) {
  const t = useTranslations("docs");
  if (state === "idle") return null;
  if (state === "error") {
    return (
      <button onClick={onRetry} className="flex items-center gap-1 text-xs font-medium text-destructive" aria-live="polite">
        <AlertCircle className="size-3.5" aria-hidden /> {t("saveFailed")}
      </button>
    );
  }
  return (
    <span className="flex items-center gap-1 text-xs text-muted-foreground" aria-live="polite">
      {state === "saved" ? (
        <Check className="size-3.5 text-ccm-sea" aria-hidden />
      ) : (
        <Loader2 className="size-3.5 animate-spin" aria-hidden />
      )}
      {state === "saved" ? t("saved") : t("saving")}
    </span>
  );
}
