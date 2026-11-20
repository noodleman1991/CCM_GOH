"use client";

import { useState } from "react";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { ArrowLeft, Plus, MessagesSquare, Archive, MoreHorizontal, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { archiveThread, createThread, renameThread } from "@/lib/actions/collaboration";
import { InlineText } from "@/components/ui/inline-text";
import { cn } from "@/lib/utils";
import { WorkspaceEmptyState } from "./workspace-empty-state";
import { ConfirmDialog } from "./confirm-dialog";
import { ThreadChat, threadSeenAt, type ChatMember } from "./thread-chat";
import type { CollaborationRole } from "@/generated/prisma";
import { LIMITS } from "@/lib/validation/limits";
import { RelativeTime } from "@/components/ui/relative-time";
import { jsonFetcher } from "@/lib/swr";

type ThreadSummary = {
  id: string;
  title: string;
  createdAt: string;
  messageCount: number;
  last: { authorId: string | null; authorName: string | null; body: string; createdAt: string } | null;
};

const THREAD_TITLE_MAX = LIMITS.collaboration.thread;
/** Starter threads offered on an empty list (titles, in the viewer's language). */
const STARTERS = ["introductions", "checkIn", "fieldNotes", "questions"] as const;

export function WorkspaceThreads({
  collaborationId,
  myRole,
  isSignedIn,
  viewerId = null,
  members = [],
  openThreadId,
  openMessageId = null,
  onOpenThread,
}: {
  collaborationId: string;
  myRole: CollaborationRole | null;
  isSignedIn: boolean;
  viewerId?: string | null;
  members?: ChatMember[];
  /** The open thread lives in the URL (?thread=…), a linked message in ?msg=…. */
  openThreadId: string | null;
  openMessageId?: string | null;
  onOpenThread: (threadId: string | null) => void;
}) {
  const t = useTranslations("collaboration");
  const tt = useTranslations("threads");
  const { data, mutate, isLoading } = useSWR<{ threads: ThreadSummary[] }>(
    `/api/collaborations/${collaborationId}/threads`,
    jsonFetcher,
    { refreshInterval: 20000, revalidateOnFocus: true }
  );
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [archiving, setArchiving] = useState<ThreadSummary | null>(null);

  const canEdit = myRole === "EDITOR" || myRole === "OWNER";
  const canPost = myRole === "COMMENTER" || canEdit;
  const threads = data?.threads ?? [];
  const open = openThreadId ? threads.find((th) => th.id === openThreadId) ?? null : null;

  const create = async (raw: string) => {
    const next = raw.trim();
    if (!next) return;
    const res = await createThread(collaborationId, next);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setTitle("");
    setAdding(false);
    await mutate();
    if ("id" in res && typeof res.id === "string") onOpenThread(res.id);
  };

  const rename = async (threadId: string, next: string) => {
    setRenaming(false);
    const res = await renameThread(collaborationId, threadId, next);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    void mutate();
  };

  const back = () => {
    onOpenThread(null);
    void mutate();
  };

  const archiveDialog = (
    <ConfirmDialog
      open={!!archiving}
      onOpenChange={(o) => !o && setArchiving(null)}
      title={t("archiveThreadTitle", { title: archiving?.title ?? "" })}
      body={t("archiveThreadBody")}
      confirmLabel={t("archiveThread")}
      onConfirm={async () => {
        if (!archiving) return;
        const res = await archiveThread(collaborationId, archiving.id);
        if (!res.ok) {
          toast.error(res.error);
          return;
        }
        toast.success(t("threadArchived"));
        if (openThreadId === archiving.id) onOpenThread(null);
        void mutate();
      }}
    />
  );

  // ── One thread, as a chat ─────────────────────────────────────────────────
  if (openThreadId) {
    if (!open) {
      return (
        <div className="space-y-4">
          <Button variant="ghost" size="sm" onClick={back}>
            <ArrowLeft className="me-2 size-4 rtl:-scale-x-100" />
            {t("backToThreads")}
          </Button>
          <p className="text-sm text-muted-foreground">{isLoading ? t("loading") : t("threadGone")}</p>
        </div>
      );
    }
    return (
      <div className="mx-auto max-w-3xl">
        <div className="mb-2 flex items-start gap-2 border-b pb-3">
          <Button variant="ghost" size="icon" className="mt-0.5 size-8 shrink-0" onClick={back} aria-label={t("backToThreads")}>
            <ArrowLeft className="size-4 rtl:-scale-x-100" />
          </Button>
          <div className="min-w-0 flex-1">
            <InlineText
              key={renaming ? "renaming" : "view"}
              maxLength={LIMITS.collaboration.thread}
              value={open.title}
              canEdit={canEdit}
              startEditing={renaming}
              onCommit={(next) => rename(open.id, next)}
              onCancel={() => setRenaming(false)}
              as="h2"
              className="break-words font-heading text-xl font-semibold text-ccm-midnight"
              placeholder={t("threadTitlePlaceholder")}
            />
            <p className="text-xs text-muted-foreground">
              {tt("startedAgo")} <RelativeTime date={open.createdAt} />
            </p>
          </div>
          {canEdit && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="size-8 shrink-0" aria-label={tt("threadMenu")}>
                  <MoreHorizontal className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setRenaming(true)}>
                  <Pencil className="me-2 size-4" aria-hidden />
                  {t("renameThread")}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setArchiving(open)}>
                  <Archive className="me-2 size-4" aria-hidden />
                  {t("archiveThread")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        <ThreadChat
          key={open.id}
          collaborationId={collaborationId}
          threadId={open.id}
          viewerId={isSignedIn ? viewerId : null}
          members={members}
          canPost={canPost}
          focusMessageId={openMessageId}
        />
        {archiveDialog}
      </div>
    );
  }

  // ── The list ──────────────────────────────────────────────────────────────
  const memberById = new Map(members.map((m) => [m.userId, m]));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="max-w-xl text-sm text-muted-foreground">{tt("subtitle")}</p>
        {canEdit && threads.length > 0 && !adding && (
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setAdding(true)}>
            <Plus className="size-4" aria-hidden />
            {t("newThread")}
          </Button>
        )}
      </div>

      {canEdit && (adding || (data && threads.length === 0)) && (
        <div className="space-y-3 rounded-xl border bg-muted/30 p-4">
          <div className="flex gap-2">
            <input
              autoFocus={adding}
              dir="auto"
              value={title}
              maxLength={THREAD_TITLE_MAX}
              placeholder={tt("titlePlaceholder")}
              aria-label={t("newThread")}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void create(title);
                if (e.key === "Escape") setAdding(false);
              }}
              className="h-9 min-w-0 flex-1 rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/40"
            />
            <Button size="sm" className="h-9" onClick={() => create(title)} disabled={!title.trim()}>
              {tt("start")}
            </Button>
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">{tt("startersLabel")}</p>
            <div className="flex flex-wrap gap-2">
              {STARTERS.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => create(tt(`starters.${k}.title`))}
                  title={tt(`starters.${k}.hint`)}
                  className="rounded-full border bg-background px-3 py-1 font-body text-sm font-medium transition-colors hover:border-ccm-water/60 hover:bg-ccm-water/10"
                >
                  {tt(`starters.${k}.title`)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {data && threads.length === 0 && !canEdit && (
        <WorkspaceEmptyState icon={MessagesSquare} title={t("emptyState.threadsTitle")} body={t("emptyState.threadsBody")} />
      )}

      {!data && isLoading && (
        <div className="space-y-2" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-muted/60" />
          ))}
        </div>
      )}

      {threads.length > 0 && (
        <ul className="divide-y overflow-hidden rounded-xl border">
          {threads.map((th) => {
            const seen = threadSeenAt(th.id);
            const unread = !!th.last && th.last.authorId !== viewerId && (!seen || seen < th.last.createdAt);
            const lastAuthor = th.last?.authorId ? memberById.get(th.last.authorId) : undefined;
            const lastName = th.last
              ? th.last.authorId && th.last.authorId === viewerId
                ? tt("you")
                : lastAuthor?.name ?? th.last.authorName ?? ""
              : "";
            return (
              <li key={th.id}>
                <button
                  type="button"
                  onClick={() => onOpenThread(th.id)}
                  className="flex w-full items-start gap-3 p-3 text-start font-body font-normal transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none sm:p-4"
                >
                  {lastAuthor || th.last ? (
                    <Avatar className="mt-0.5 size-9 shrink-0">
                      {lastAuthor?.image && <AvatarImage src={lastAuthor.image} alt="" />}
                      <AvatarFallback className="bg-ccm-water/15 text-xs font-semibold text-ccm-sea">
                        {(lastName || "?").slice(0, 1).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                      <MessagesSquare className="size-4" aria-hidden />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className={cn("min-w-0 flex-1 truncate text-ccm-midnight", unread ? "font-bold" : "font-semibold")}>
                        <bdi>{th.title}</bdi>
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        <RelativeTime date={th.last?.createdAt ?? th.createdAt} />
                      </span>
                    </span>
                    <span className="mt-0.5 flex items-center gap-2">
                      <span className={cn("min-w-0 flex-1 truncate text-sm", unread ? "text-foreground" : "text-muted-foreground")}>
                        {th.last ? (
                          <>
                            <bdi className="font-medium">{lastName}</bdi>: <bdi>{th.last.body}</bdi>
                          </>
                        ) : (
                          tt("noMessages")
                        )}
                      </span>
                      {unread ? (
                        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-ccm-sea">
                          <span className="size-2 rounded-full bg-ccm-sea" aria-hidden />
                          {tt("new")}
                        </span>
                      ) : (
                        th.messageCount > 0 && (
                          <span className="shrink-0 rounded-full bg-muted px-1.5 text-[11px] tabular-nums text-muted-foreground">
                            {th.messageCount}
                          </span>
                        )
                      )}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {archiveDialog}
    </div>
  );
}
