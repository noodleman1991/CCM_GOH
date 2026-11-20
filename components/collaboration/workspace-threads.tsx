"use client";

import { useState } from "react";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Plus, MessagesSquare, Pencil, Archive } from "lucide-react";
import { archiveThread, createThread, renameThread } from "@/lib/actions/collaboration";
import { InlineText } from "@/components/ui/inline-text";
import { CommentSection } from "@/components/comments/comment-section";
import { WorkspaceEmptyState } from "./workspace-empty-state";
import { ConfirmDialog } from "./confirm-dialog";
import type { CollaborationRole } from "@/generated/prisma";
import { LIMITS } from "@/lib/validation/limits";
import { RelativeTime } from "@/components/ui/relative-time";
import { jsonFetcher } from "@/lib/swr";

type Thread = { id: string; title: string; createdAt: string };

const THREAD_TITLE_MAX = LIMITS.collaboration.thread;

export function WorkspaceThreads({
  collaborationId,
  myRole,
  isSignedIn,
  openThreadId,
  onOpenThread,
}: {
  collaborationId: string;
  myRole: CollaborationRole | null;
  isSignedIn: boolean;
  /** The open thread lives in the URL (?thread=…). */
  openThreadId: string | null;
  onOpenThread: (threadId: string | null) => void;
}) {
  const t = useTranslations("collaboration");
  const { data, mutate, isLoading } = useSWR<{ threads: Thread[] }>(
    `/api/collaborations/${collaborationId}/threads`,
    jsonFetcher,
    { revalidateOnFocus: false }
  );
  const [title, setTitle] = useState("");
  const [renaming, setRenaming] = useState<string | null>(null);
  const [archiving, setArchiving] = useState<Thread | null>(null);

  const canEdit = myRole === "EDITOR" || myRole === "OWNER";
  const threads = data?.threads ?? [];
  const open = openThreadId ? threads.find((th) => th.id === openThreadId) ?? null : null;

  const create = async () => {
    const next = title.trim();
    if (!next) return;
    setTitle("");
    const res = await createThread(collaborationId, next);
    if (!res.ok) { toast.error(res.error); return; }
    await mutate();
    if ("id" in res && typeof res.id === "string") onOpenThread(res.id);
  };

  const rename = async (threadId: string, next: string) => {
    setRenaming(null);
    const res = await renameThread(collaborationId, threadId, next);
    if (!res.ok) { toast.error(res.error); return; }
    mutate();
  };

  if (openThreadId) {
    if (!open) {
      return (
        <div className="space-y-4">
          <Button variant="ghost" size="sm" onClick={() => onOpenThread(null)}>
            <ArrowLeft className="size-4 me-2 rtl:-scale-x-100" />
            {t("backToThreads")}
          </Button>
          <p className="text-sm text-muted-foreground">{isLoading ? t("loading") : t("threadGone")}</p>
        </div>
      );
    }
    return (
      <div className="space-y-4">
        <Button variant="ghost" size="sm" onClick={() => onOpenThread(null)}>
          <ArrowLeft className="size-4 me-2 rtl:-scale-x-100" />
          {t("backToThreads")}
        </Button>
        <h2 className="text-xl font-heading font-semibold text-ccm-midnight">
          <bdi>{open.title}</bdi>
        </h2>
        {/* Reuse the polymorphic comment engine for thread discussion */}
        <CommentSection
          targetType="collaborationThread"
          targetId={open.id}
          isSignedIn={isSignedIn}
          canComment={myRole === "COMMENTER" || myRole === "EDITOR" || myRole === "OWNER"}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {threads.length === 0 && !canEdit ? (
        <WorkspaceEmptyState
          icon={MessagesSquare}
          title={t("emptyState.threadsTitle")}
          body={t("emptyState.threadsBody")}
        />
      ) : (
        <ul className="divide-y rounded-lg border">
          {threads.map((th) => (
            <li key={th.id} className="group flex items-center gap-3 p-3 hover:bg-muted/50">
              <MessagesSquare className="size-4 flex-shrink-0 text-ccm-sea" aria-hidden="true" />
              {renaming === th.id ? (
                <div className="min-w-0 flex-1">
                  <InlineText
                    maxLength={LIMITS.collaboration.thread}
                    value={th.title}
                    onCommit={(next) => rename(th.id, next)}
                    canEdit
                    startEditing
                    onCancel={() => setRenaming(null)}
                    as="span"
                    className="break-words font-medium"
                    placeholder={t("threadTitlePlaceholder")}
                  />
                </div>
              ) : (
                <button
                  onClick={() => onOpenThread(th.id)}
                  className="min-w-0 flex-1 truncate py-1 text-start font-medium hover:text-ccm-sea"
                  title={th.title}
                >
                  <bdi>{th.title}</bdi>
                </button>
              )}
              <span className="shrink-0 text-xs text-muted-foreground">
                <RelativeTime date={th.createdAt} />
              </span>
              {canEdit && renaming !== th.id && (
                <span className="flex shrink-0 items-center opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                  <Button variant="ghost" size="icon" className="size-8" onClick={() => setRenaming(th.id)} aria-label={t("renameThread")}>
                    <Pencil className="size-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="size-8" onClick={() => setArchiving(th)} aria-label={t("archiveThread")}>
                    <Archive className="size-3.5" />
                  </Button>
                </span>
              )}
            </li>
          ))}

          {/* Persistent inline add-row (Notion-style): type + Enter to create. */}
          {canEdit && (
            <li className="flex items-center gap-3 p-2">
              <Plus className="size-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("newThread")}
                maxLength={THREAD_TITLE_MAX}
                onKeyDown={(e) => e.key === "Enter" && create()}
                className="h-8 border-0 bg-transparent shadow-none focus-visible:ring-0"
                aria-label={t("newThread")}
              />
            </li>
          )}
        </ul>
      )}
      <ConfirmDialog
        open={!!archiving}
        onOpenChange={(o) => !o && setArchiving(null)}
        title={t("archiveThreadTitle", { title: archiving?.title ?? "" })}
        body={t("archiveThreadBody")}
        confirmLabel={t("archiveThread")}
        onConfirm={async () => {
          if (!archiving) return;
          const res = await archiveThread(collaborationId, archiving.id);
          if (!res.ok) { toast.error(res.error); return; }
          toast.success(t("threadArchived"));
          mutate();
        }}
      />
    </div>
  );
}
