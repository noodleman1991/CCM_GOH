"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { ArrowLeft, Plus, FileText, Trash2, Check, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InlineText } from "@/components/ui/inline-text";
import { RelativeTime } from "@/components/ui/relative-time";
import PortableTextRenderer from "@/components/portable-text-renderer";
import PortableTextEditor from "@/components/forms/portable-text-editor";
import { createDoc, renameDoc, updateDocContent, deleteDoc } from "@/lib/actions/docs";
import { WorkspaceEmptyState } from "./workspace-empty-state";
import { ConfirmDialog } from "./confirm-dialog";
import { useDocAutosave, type SaveState } from "./use-doc-autosave";
import { LIMITS } from "@/lib/validation/limits";

type Doc = { id: string; title: string; content: unknown; updatedAt: string };

/**
 * Workspace documents (Notion-style). Editors get the rich editor with an
 * autosave that can't drop an edit; viewers/public get the read-only renderer.
 * The open doc lives in the URL (?tab=docs&doc=…).
 */
export function WorkspaceDocs({
  collaborationId,
  initialDocs,
  canEdit,
  openDocId,
  onOpenDoc,
}: {
  collaborationId: string;
  initialDocs: Doc[];
  canEdit: boolean;
  openDocId: string | null;
  onOpenDoc: (docId: string | null, opts?: { replace?: boolean }) => void;
}) {
  const t = useTranslations("docs");
  const tCommon = useTranslations("common");
  const tc = useTranslations("collaboration");
  const [docs, setDocs] = useState<Doc[]>(initialDocs);
  const [deleting, setDeleting] = useState<Doc | null>(null);
  const autosave = useDocAutosave(async (docId, content) => {
    const res = await updateDocContent(collaborationId, docId, content);
    if (res.ok) setDocs((d) => d.map((x) => (x.id === docId ? { ...x, updatedAt: new Date().toISOString() } : x)));
    return res;
  });

  const open = docs.find((d) => d.id === openDocId) ?? null;

  const openDoc = async (docId: string | null) => {
    if (openDocId) await autosave.flush(openDocId);
    onOpenDoc(docId);
  };

  const create = async () => {
    const res = await createDoc(collaborationId);
    if (!res.ok) { toast.error(res.error); return; }
    const doc: Doc = { id: res.docId, title: tCommon("untitled"), content: [], updatedAt: new Date().toISOString() };
    setDocs((d) => [...d, doc]);
    await openDoc(doc.id);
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
    if (!res.ok) { toast.error(res.error); return; }
    setDocs((d) => d.filter((x) => x.id !== doc.id));
    if (openDocId === doc.id) onOpenDoc(null, { replace: true });
    toast.success(t("deleted", { title: doc.title || t("untitled") }));
  };

  const onContentChange = (docId: string, content: unknown[]) => {
    setDocs((d) => d.map((x) => (x.id === docId ? { ...x, content } : x)));
    autosave.schedule(docId, content);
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
            <ArrowLeft className="size-4 me-2 rtl:-scale-x-100" />
            {t("backToDocs")}
          </Button>
          <p className="text-sm text-muted-foreground">{t("docGone")}</p>
        </div>
      );
    }
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={() => openDoc(null)}>
            <ArrowLeft className="size-4 me-2 rtl:-scale-x-100" />
            {t("backToDocs")}
          </Button>
          <div className="flex items-center gap-2">
            {canEdit && <SaveIndicator state={autosave.stateOf(open.id)} onRetry={() => autosave.flush(open.id)} />}
            {canEdit && (
              <Button variant="ghost" size="icon" className="size-8" onClick={() => setDeleting(open)} aria-label={t("deleteDoc")}>
                <Trash2 className="size-4" />
              </Button>
            )}
          </div>
        </div>
        <InlineText maxLength={LIMITS.collaboration.doc}
          value={open.title}
          onCommit={(next) => rename(open.id, next)}
          canEdit={canEdit}
          as="h2"
          placeholder={t("untitled")}
          className="text-2xl font-heading font-semibold text-ccm-midnight"
          inputClassName="text-2xl font-heading font-semibold"
        />
        {canEdit ? (
          <PortableTextEditor
            key={open.id}
            value={(open.content as unknown[]) ?? []}
            onChangeAction={(v) => onContentChange(open.id, v)}
            placeholder={t("startWriting")}
          />
        ) : (
          <div className="prose prose-sm max-w-none">
            <PortableTextRenderer value={(open.content as never) ?? []} />
          </div>
        )}
        {deleteDialog}
      </div>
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
    <div className="space-y-3">
      <ul className="divide-y rounded-lg border">
        {docs.map((d) => (
          <li key={d.id} className="group flex items-center gap-3 p-3 hover:bg-muted/50">
            <FileText className="size-4 flex-shrink-0 text-ccm-sea" aria-hidden="true" />
            <button onClick={() => openDoc(d.id)} className="min-w-0 flex-1 truncate py-1 text-start font-medium hover:text-ccm-sea">
              <bdi>{d.title || t("untitled")}</bdi>
            </button>
            <span className="shrink-0 text-xs text-muted-foreground">
              {t("edited")} <RelativeTime date={d.updatedAt} />
            </span>
            {canEdit && (
              <Button
                variant="ghost"
                size="icon"
                className="size-8 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                onClick={() => setDeleting(d)}
                aria-label={t("deleteDoc")}
              >
                <Trash2 className="size-3.5" />
              </Button>
            )}
          </li>
        ))}
      </ul>
      {canEdit && (
        <Button variant="outline" onClick={create} className="gap-2">
          <Plus className="size-4" />
          {t("newDoc")}
        </Button>
      )}
      {deleteDialog}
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
