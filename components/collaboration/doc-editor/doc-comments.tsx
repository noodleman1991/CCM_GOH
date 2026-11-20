"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { CheckCircle2, ChevronDown, MessageSquare, Trash2, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { RelativeTime } from "@/components/ui/relative-time";
import { cn } from "@/lib/utils";
import { deleteComment, postComment } from "@/lib/actions/comments";
import type { CommentDTO, CommentPage } from "@/lib/comments/types";

export type DocThread = { root: CommentDTO; replies: CommentDTO[] };

/** Every page of a target's comments (doc discussions are small; cap 5 pages). */
async function fetchAllComments(url: string): Promise<CommentDTO[]> {
  const all: CommentDTO[] = [];
  let cursor: string | null = null;
  for (let i = 0; i < 5; i++) {
    const res: Response = await fetch(cursor ? `${url}&cursor=${encodeURIComponent(cursor)}` : url);
    if (!res.ok) break;
    const page = (await res.json()) as CommentPage;
    all.push(...page.comments);
    cursor = page.nextCursor;
    if (!cursor) break;
  }
  return all;
}

export function useDocComments(docId: string) {
  const { data, mutate, isLoading } = useSWR(
    `/api/comments?targetType=collaborationDoc&targetId=${encodeURIComponent(docId)}`,
    fetchAllComments,
    { refreshInterval: 15000, revalidateOnFocus: true }
  );
  const threads = useMemo(() => {
    const visible = (data ?? []).filter((c) => c.status !== "DELETED_BY_AUTHOR" && c.status !== "REMOVED_BY_MOD");
    const roots = visible.filter((c) => !c.parentId);
    return roots.map<DocThread>((root) => ({
      root,
      replies: visible
        .filter((c) => c.parentId === root.id)
        .sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1)),
    }));
  }, [data]);
  return { threads, mutate, isLoading };
}

/** Enter sends, Shift+Enter breaks the line; @username notifies. */
export function CommentComposer({
  placeholder,
  submitLabel,
  autoFocus,
  onSubmit,
  onCancel,
  compact,
}: {
  placeholder: string;
  submitLabel: string;
  autoFocus?: boolean;
  onSubmit: (body: string) => Promise<boolean>;
  onCancel?: () => void;
  compact?: boolean;
}) {
  const tCommon = useTranslations("common");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [body]);
  const send = async () => {
    const text = body.trim();
    if (!text || busy) return;
    setBusy(true);
    const ok = await onSubmit(text);
    setBusy(false);
    if (ok) setBody("");
  };
  return (
    <div className="space-y-2">
      <textarea
        ref={ref}
        autoFocus={autoFocus}
        dir="auto"
        value={body}
        rows={compact ? 1 : 2}
        maxLength={4000}
        placeholder={placeholder}
        onChange={(e) => setBody(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            void send();
          }
          if (e.key === "Escape") onCancel?.();
        }}
        className="w-full resize-none rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/40"
      />
      {(!compact || body) && (
        <div className="flex justify-end gap-2">
          {onCancel && (
            <Button size="sm" variant="ghost" onClick={onCancel} disabled={busy}>
              {tCommon("cancel")}
            </Button>
          )}
          <Button size="sm" onClick={send} disabled={busy || !body.trim()}>
            {submitLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

function CommentLine({ c, onDelete }: { c: CommentDTO; onDelete?: () => void }) {
  const t = useTranslations("docEditor");
  return (
    <div className="group/line flex gap-2">
      <Avatar className="size-6 shrink-0">
        {c.authorImage && <AvatarImage src={c.authorImage} alt="" />}
        <AvatarFallback className="text-[10px]">{(c.authorName ?? "?").slice(0, 1)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-1.5 text-xs">
          <span className="truncate font-semibold text-foreground">
            <bdi>{c.authorName ?? t("someone")}</bdi>
          </span>
          <span className="shrink-0 text-muted-foreground">
            <RelativeTime date={c.createdAt} />
          </span>
          {c.mine && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="ms-auto text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover/line:opacity-100 focus:opacity-100"
              aria-label={t("deleteComment")}
            >
              <Trash2 className="size-3.5" />
            </button>
          )}
        </p>
        <p className="whitespace-pre-wrap break-words text-sm">
          <bdi>{c.body}</bdi>
        </p>
        {c.status === "PENDING" && <p className="text-[11px] text-muted-foreground">{t("pendingReview")}</p>}
      </div>
    </div>
  );
}

/**
 * The comments rail. Open threads follow the order they appear in the doc;
 * resolved ones (no longer anchored) collapse under "Resolved".
 */
export function DocComments({
  docId,
  threads,
  anchoredIds,
  quotes,
  activeId,
  onActivate,
  pending,
  onCreate,
  onCancelPending,
  onResolve,
  canComment,
  canResolve,
  onClose,
  onChanged,
}: {
  docId: string;
  threads: DocThread[];
  /** Thread ids still anchored in the doc, in document order. */
  anchoredIds: string[];
  quotes: Record<string, string>;
  activeId: string | null;
  onActivate: (id: string) => void;
  pending: { quote: string } | null;
  onCreate: (body: string) => Promise<boolean>;
  onCancelPending: () => void;
  onResolve: (id: string) => void;
  canComment: boolean;
  canResolve: boolean;
  onClose?: () => void;
  onChanged: () => void;
}) {
  const t = useTranslations("docEditor");
  const [showResolved, setShowResolved] = useState(false);
  const byId = new Map(threads.map((th) => [th.root.id, th]));
  const open = anchoredIds.map((id) => byId.get(id)).filter((x): x is DocThread => !!x);
  const resolved = threads.filter((th) => !anchoredIds.includes(th.root.id));

  useEffect(() => {
    if (!activeId) return;
    document.getElementById(`doc-thread-${activeId}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeId]);

  const reply = async (rootId: string, body: string) => {
    const res = await postComment({ targetType: "collaborationDoc", targetId: docId, parentId: rootId, body });
    if (!res.ok) {
      toast.error(res.error);
      return false;
    }
    onChanged();
    return true;
  };
  const remove = async (id: string) => {
    const res = await deleteComment(id);
    if (!res.ok) toast.error(res.error ?? t("deleteFailed"));
    onChanged();
  };

  const card = (th: DocThread, isOpen: boolean) => {
    const active = activeId === th.root.id;
    return (
      <div
        key={th.root.id}
        id={`doc-thread-${th.root.id}`}
        onClick={() => onActivate(th.root.id)}
        className={cn(
          "cursor-pointer space-y-3 rounded-xl border bg-background p-3 transition-shadow",
          active ? "border-ccm-amber/70 shadow-md" : "hover:shadow-sm",
          !isOpen && "opacity-80"
        )}
      >
        {isOpen && quotes[th.root.id] && (
          <p className="line-clamp-2 border-s-2 border-ccm-amber ps-2 text-xs italic text-muted-foreground">
            <bdi>{quotes[th.root.id]}</bdi>
          </p>
        )}
        <CommentLine c={th.root} onDelete={() => remove(th.root.id)} />
        {th.replies.map((r) => (
          <CommentLine key={r.id} c={r} onDelete={() => remove(r.id)} />
        ))}
        {isOpen && (active || th.replies.length === 0) && (
          <div className="flex items-start gap-2" onClick={(e) => e.stopPropagation()}>
            {canComment && (
              <div className="min-w-0 flex-1">
                <CommentComposer compact placeholder={t("replyPlaceholder")} submitLabel={t("reply")} onSubmit={(b) => reply(th.root.id, b)} />
              </div>
            )}
            {canResolve && (
              <Button
                size="icon"
                variant="ghost"
                className="size-8 shrink-0 text-ccm-sea"
                onClick={() => onResolve(th.root.id)}
                aria-label={t("resolve")}
                title={t("resolve")}
              >
                <CheckCircle2 className="size-4" />
              </Button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="flex h-full flex-col gap-3" aria-label={t("comments")}>
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-ccm-midnight">
          <MessageSquare className="size-4" aria-hidden /> {t("comments")}
          {open.length > 0 && <span className="rounded-full bg-muted px-1.5 text-[11px] tabular-nums">{open.length}</span>}
        </h3>
        {onClose && (
          <Button size="icon" variant="ghost" className="size-7" onClick={onClose} aria-label={t("closeComments")}>
            <X className="size-4" />
          </Button>
        )}
      </div>

      {pending && (
        <div className="space-y-2 rounded-xl border border-ccm-amber/70 bg-ccm-amber/5 p-3">
          <p className="line-clamp-2 border-s-2 border-ccm-amber ps-2 text-xs italic text-muted-foreground">
            <bdi>{pending.quote}</bdi>
          </p>
          <CommentComposer autoFocus placeholder={t("commentPlaceholder")} submitLabel={t("comment")} onSubmit={onCreate} onCancel={onCancelPending} />
        </div>
      )}

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pb-4">
        {open.map((th) => card(th, true))}
        {open.length === 0 && !pending && (
          <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
            {canComment ? t("noCommentsHint") : t("noComments")}
          </p>
        )}
        {resolved.length > 0 && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowResolved((v) => !v)}
              className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
              aria-expanded={showResolved}
            >
              <ChevronDown className={cn("size-3.5 transition-transform", !showResolved && "-rotate-90 rtl:rotate-90")} aria-hidden />
              {t("resolvedCount", { count: resolved.length })}
            </button>
            {showResolved && <div className="mt-2 space-y-2">{resolved.map((th) => card(th, false))}</div>}
          </div>
        )}
      </div>
    </aside>
  );
}
