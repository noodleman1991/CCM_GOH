"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import useSWRInfinite from "swr/infinite";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  ArrowDown,
  CornerUpLeft,
  Link2,
  MessagesSquare,
  MoreHorizontal,
  Pencil,
  RotateCcw,
  SendHorizontal,
  SmilePlus,
  Trash2,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { jsonFetcher } from "@/lib/swr";
import { deleteComment, editComment, postComment, toggleReaction } from "@/lib/actions/comments";
import type { CommentDTO, CommentPage } from "@/lib/comments/types";
import {
  insertMention,
  layoutMessages,
  matchMentionables,
  mentionAt,
  relativeDay,
  splitBody,
} from "@/lib/collaboration/chat";
import { workspaceHref } from "@/lib/collaboration/links";
import { ConfirmDialog } from "./confirm-dialog";

export type ChatMember = { userId: string; name: string; image?: string | null; username?: string | null };

const QUICK_REACTIONS = ["👍", "❤️", "🎉", "🙏", "👀", "💡"] as const;
const MESSAGE_MAX = 4000;
const POLL_MS = 4000;

// ── Remembered per browser: what you've read, and an unsent draft ──────────

const seenKey = (threadId: string) => `ccm.threadSeen.${threadId}`;
const draftKey = (threadId: string) => `ccm.threadDraft.${threadId}`;

/** When you last read this thread (ISO), or null. Browser-local; no schema. */
export function threadSeenAt(threadId: string): string | null {
  try {
    return localStorage.getItem(seenKey(threadId));
  } catch {
    return null;
  }
}
function markThreadSeen(threadId: string, iso: string) {
  try {
    const prev = localStorage.getItem(seenKey(threadId));
    if (!prev || prev < iso) localStorage.setItem(seenKey(threadId), iso);
  } catch {
    /* private mode */
  }
}
function readDraft(threadId: string) {
  try {
    return localStorage.getItem(draftKey(threadId)) ?? "";
  } catch {
    return "";
  }
}
function writeDraft(threadId: string, body: string) {
  try {
    if (body.trim()) localStorage.setItem(draftKey(threadId), body);
    else localStorage.removeItem(draftKey(threadId));
  } catch {
    /* private mode */
  }
}

function scrollParent(el: HTMLElement): HTMLElement | Window {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight) return p;
  }
  return window;
}

function toggleIn(rs: CommentDTO["reactions"], emoji: string): CommentDTO["reactions"] {
  const r = rs.find((x) => x.emoji === emoji);
  if (!r) return [...rs, { emoji, count: 1, mine: true }];
  if (r.mine) return r.count <= 1 ? rs.filter((x) => x !== r) : rs.map((x) => (x === r ? { ...x, count: x.count - 1, mine: false } : x));
  return rs.map((x) => (x === r ? { ...x, count: x.count + 1, mine: true } : x));
}

type Outgoing = {
  tempId: string;
  body: string;
  parentId: string | null;
  createdAt: string;
  state: "sending" | "failed";
  error?: string;
  /** Set once the server has it; the row hides when the list shows it. */
  id?: string;
};

/** What a chat is attached to: a workspace thread, or one task's comments. */
export type ChatTarget = "collaborationThread" | "collaborationTask";

/**
 * A workspace thread as a chat: newest at the bottom, a message box that
 * stays in reach, replies that quote what they answer, reactions, @mentions
 * with suggestions, and new messages arriving without a reload.
 *
 * The same chat carries a task's comments (`targetType="collaborationTask"`,
 * `compact`): it sits under the notes in the task panel, so it drops the tall
 * minimum height and speaks of comments rather than messages.
 */
export function ThreadChat({
  collaborationId,
  threadId,
  targetType = "collaborationThread",
  compact = false,
  viewerId,
  members,
  canPost,
  focusMessageId = null,
  onCount,
}: {
  collaborationId: string;
  /** The thread's id — or the task's, for task comments. */
  threadId: string;
  targetType?: ChatTarget;
  compact?: boolean;
  viewerId: string | null;
  members: ChatMember[];
  canPost: boolean;
  /** ?msg=… — scroll to and highlight this message once it's loaded. */
  focusMessageId?: string | null;
  /** How many messages there are, once all are loaded (a task card's count). */
  onCount?: (count: number) => void;
}) {
  const t = useTranslations("threadChat");
  const locale = useLocale();
  const onTask = targetType === "collaborationTask";
  /** Task comments word a few lines differently ("No comments yet"). */
  const tt = (key: "emptyTitle" | "emptyBody" | "emptyBodyReadOnly" | "readOnly" | "placeholder" | "messages" | "unavailable") =>
    onTask ? t(`task.${key}`) : t(key);
  const base = `/api/comments?targetType=${targetType}&targetId=${encodeURIComponent(threadId)}`;
  const { data, size, setSize, mutate, isLoading, error } = useSWRInfinite<CommentPage>(
    (i, prev: CommentPage | null) =>
      i === 0 ? base : prev?.nextCursor ? `${base}&cursor=${encodeURIComponent(prev.nextCursor)}` : null,
    jsonFetcher,
    { refreshInterval: POLL_MS, revalidateFirstPage: true, revalidateOnFocus: true }
  );

  const [outbox, setOutbox] = useState<Outgoing[]>([]);
  const [replyTo, setReplyTo] = useState<CommentDTO | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<CommentDTO | null>(null);
  const [atBottom, setAtBottom] = useState(true);
  const [unseen, setUnseen] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<{ id: string; top: number } | null>(null);
  const lastIdRef = useRef<string | null>(null);
  const settledRef = useRef(false);

  // Chronological, de-duplicated (pages are newest-first).
  const messages = useMemo(() => {
    const seen = new Set<string>();
    const out: CommentDTO[] = [];
    for (const page of data ?? []) {
      for (const c of page.comments) {
        if (seen.has(c.id) || c.status === "DELETED_BY_AUTHOR" || c.status === "REMOVED_BY_MOD") continue;
        seen.add(c.id);
        out.push(c);
      }
    }
    return out.reverse();
  }, [data]);
  const byId = useMemo(() => new Map(messages.map((m) => [m.id, m])), [messages]);
  const items = useMemo(() => layoutMessages(messages), [messages]);
  const memberById = useMemo(() => new Map(members.map((m) => [m.userId, m])), [members]);
  const usernames = useMemo(
    () => new Set(members.flatMap((m) => (m.username ? [m.username.toLowerCase()] : []))),
    [members]
  );
  const pendingOut = outbox.filter((o) => !(o.id && byId.has(o.id)));
  const hasEarlier = !!data?.[data.length - 1]?.nextCursor;

  // Only a full count is a count: with earlier pages unloaded it would shrink.
  // Reported once per change, so a parent re-rendering on it can't loop.
  const visibleCount = messages.filter((m) => m.status === "VISIBLE").length;
  const reportedRef = useRef<number | null>(null);
  useEffect(() => {
    if (!data || hasEarlier || reportedRef.current === visibleCount) return;
    reportedRef.current = visibleCount;
    onCount?.(visibleCount);
  }, [data, hasEarlier, visibleCount, onCount]);

  const timeFmt = useMemo(() => new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }), [locale]);
  const fullFmt = useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "short" }), [locale]);
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" }), [locale]);

  // ── Scrolling ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const el = bottomRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setAtBottom(entry.isIntersecting), { rootMargin: "0px 0px 160px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollToBottom = (smooth = true) =>
    requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" }));

  const flash = (id: string) => {
    const el = document.getElementById(`msg-${id}`);
    if (!el) return false;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    setHighlight(id);
    window.setTimeout(() => setHighlight((h) => (h === id ? null : h)), 2400);
    return true;
  };

  // First load: land on the linked message (loading earlier pages to find
  // it), otherwise at the newest.
  useEffect(() => {
    if (settledRef.current || !data) return;
    if (focusMessageId && !byId.has(focusMessageId) && hasEarlier && size < 6) {
      void setSize(size + 1);
      return;
    }
    settledRef.current = true;
    lastIdRef.current = messages[messages.length - 1]?.id ?? null;
    requestAnimationFrame(() => {
      if (!(focusMessageId && flash(focusMessageId))) bottomRef.current?.scrollIntoView({ block: "nearest" });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs until the first settle only
  }, [data, focusMessageId]);

  // New messages: follow along if you're at the bottom, else count them.
  useEffect(() => {
    if (!settledRef.current) return;
    const last = messages[messages.length - 1];
    if (!last || last.id === lastIdRef.current) return;
    const prevIdx = lastIdRef.current ? messages.findIndex((m) => m.id === lastIdRef.current) : -1;
    lastIdRef.current = last.id;
    // prevIdx < 0: the previous newest was deleted — only the new last is news.
    const fresh = (prevIdx < 0 ? [last] : messages.slice(prevIdx + 1)).filter((m) => !m.mine);
    if (last.mine || atBottom) scrollToBottom();
    else if (fresh.length) setUnseen((n) => n + fresh.length);
  }, [messages, atBottom]);

  useEffect(() => {
    const last = messages[messages.length - 1];
    if (atBottom && last) {
      markThreadSeen(threadId, last.createdAt);
      setUnseen(0);
    }
  }, [atBottom, messages, threadId]);

  // "Load earlier" keeps the message you were reading where it was.
  const loadEarlier = () => {
    const first = messages[0];
    const el = first && document.getElementById(`msg-${first.id}`);
    anchorRef.current = el ? { id: first.id, top: el.getBoundingClientRect().top } : null;
    void setSize(size + 1);
  };
  useLayoutEffect(() => {
    const a = anchorRef.current;
    if (!a || messages[0]?.id === a.id) return;
    anchorRef.current = null;
    const el = document.getElementById(`msg-${a.id}`);
    if (!el) return;
    const delta = el.getBoundingClientRect().top - a.top;
    if (Math.abs(delta) > 1) scrollParent(el).scrollBy(0, delta);
  }, [messages]);

  // ── Actions ───────────────────────────────────────────────────────────────
  const send = async (body: string, parentId: string | null, retryOf?: string) => {
    const tempId = retryOf ?? `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setOutbox((o) =>
      retryOf
        ? o.map((x) => (x.tempId === retryOf ? { ...x, state: "sending", error: undefined } : x))
        : [...o, { tempId, body, parentId, createdAt: new Date().toISOString(), state: "sending" }]
    );
    scrollToBottom();
    const res = await postComment({ targetType, targetId: threadId, parentId: parentId ?? undefined, body });
    if (!res.ok) {
      setOutbox((o) => o.map((x) => (x.tempId === tempId ? { ...x, state: "failed", error: res.error } : x)));
      return;
    }
    if (res.held) toast.message(t("heldForReview"));
    setOutbox((o) => o.map((x) => (x.tempId === tempId ? { ...x, id: res.id } : x)));
    await mutate();
    setOutbox((o) => o.filter((x) => x.tempId !== tempId));
  };

  const react = async (m: CommentDTO, emoji: string) => {
    if (!canPost) return;
    await mutate(
      (pages) =>
        pages?.map((p) => ({
          ...p,
          comments: p.comments.map((c) => (c.id === m.id ? { ...c, reactions: toggleIn(c.reactions, emoji) } : c)),
        })),
      { revalidate: false }
    );
    const res = await toggleReaction(m.id, emoji);
    if (!res.ok) toast.error(res.error ?? t("reactFailed"));
    void mutate();
  };

  const saveEdit = async (m: CommentDTO, body: string) => {
    const res = await editComment(m.id, body);
    if (!res.ok) {
      toast.error(res.error);
      return false;
    }
    if (res.held) toast.message(t("heldForReview"));
    setEditing(null);
    await mutate();
    return true;
  };

  const copyLink = async (m: CommentDTO) => {
    const href = onTask
      ? workspaceHref(collaborationId, "plan", { task: threadId, msg: m.id })
      : workspaceHref(collaborationId, "threads", { thread: threadId, msg: m.id });
    const url = new URL(href, window.location.origin);
    try {
      await navigator.clipboard.writeText(url.toString());
      toast.success(t("linkCopied"));
    } catch {
      toast.error(t("linkCopyFailed"));
    }
  };

  const nameOf = (m: { authorId: string | null; authorName: string | null }) =>
    (m.authorId ? memberById.get(m.authorId)?.name : null) ?? m.authorName ?? t("someone");

  // ── Render ────────────────────────────────────────────────────────────────
  if (error) {
    return <p className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">{tt("unavailable")}</p>;
  }

  const me = viewerId ? memberById.get(viewerId) : undefined;

  return (
    <div className="flex flex-col">
      <div role="log" aria-live="polite" aria-relevant="additions" aria-label={tt("messages")} className={cn("pb-2", !compact && "min-h-[40vh]")}>
        {hasEarlier && (
          <div className="flex justify-center py-2">
            <Button variant="ghost" size="sm" onClick={loadEarlier}>
              {t("loadEarlier")}
            </Button>
          </div>
        )}

        {isLoading && !data && (
          <div className="space-y-5 py-4" aria-hidden>
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3">
                <div className="size-8 animate-pulse rounded-full bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-28 animate-pulse rounded bg-muted" />
                  <div className={cn("h-3 animate-pulse rounded bg-muted", i === 1 ? "w-2/3" : "w-5/6")} />
                </div>
              </div>
            ))}
          </div>
        )}

        {data && messages.length === 0 && pendingOut.length === 0 &&
          (compact ? (
            <div className="flex items-start gap-3 py-2 text-sm">
              <MessagesSquare className="mt-0.5 size-4 shrink-0 text-ccm-sea" aria-hidden />
              <p className="text-muted-foreground">
                <span className="font-medium text-ccm-midnight">{tt("emptyTitle")}</span>{" "}
                {canPost ? tt("emptyBody") : tt("emptyBodyReadOnly")}
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-ccm-water/10 text-ccm-sea">
                <MessagesSquare className="size-6" aria-hidden />
              </span>
              <p className="font-heading font-semibold text-ccm-midnight">{tt("emptyTitle")}</p>
              <p className="max-w-sm text-sm text-muted-foreground">{canPost ? tt("emptyBody") : tt("emptyBodyReadOnly")}</p>
            </div>
          ))}

        {items.map((item) => {
          if (item.kind === "day") {
            const rel = relativeDay(item.date);
            return (
              <div key={`day-${item.key}`} className="sticky top-0 z-[1] flex justify-center py-3">
                <span className="rounded-full border bg-background/95 px-3 py-0.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
                  {rel === "today" ? t("today") : rel === "yesterday" ? t("yesterday") : dayFmt.format(new Date(item.date))}
                </span>
              </div>
            );
          }
          const m = item.message;
          const parent = m.parentId ? byId.get(m.parentId) ?? null : null;
          return (
            <MessageRow
              key={m.id}
              m={m}
              name={nameOf(m)}
              image={(m.authorId ? memberById.get(m.authorId)?.image : null) ?? m.authorImage}
              startsRun={item.startsRun}
              time={timeFmt.format(new Date(m.createdAt))}
              fullTime={fullFmt.format(new Date(m.createdAt))}
              parent={m.parentId ? { found: !!parent, name: parent ? nameOf(parent) : "", body: parent?.body ?? "" } : null}
              onQuoteClick={() => m.parentId && flash(m.parentId)}
              usernames={usernames}
              selected={selected === m.id}
              highlighted={highlight === m.id}
              editing={editing === m.id}
              canPost={canPost}
              onSelect={() => setSelected((s) => (s === m.id ? null : m.id))}
              onReact={(emoji) => react(m, emoji)}
              onReply={() => setReplyTo(m)}
              onEdit={() => setEditing(m.id)}
              onCancelEdit={() => setEditing(null)}
              onSaveEdit={(body) => saveEdit(m, body)}
              onDelete={() => setConfirmDelete(m)}
              onCopyLink={() => copyLink(m)}
            />
          );
        })}

        {pendingOut.map((o) => (
          <div key={o.tempId} className="mt-3 flex gap-3 px-2">
            <ChatAvatar name={me?.name ?? t("you")} image={me?.image} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                <bdi>{me?.name ?? t("you")}</bdi>
              </p>
              <p dir="auto" className={cn("whitespace-pre-wrap break-words text-start text-[0.9375rem] leading-relaxed", o.state === "sending" && "opacity-60")}>
                {o.body}
              </p>
              {o.state === "sending" ? (
                <p className="text-xs text-muted-foreground">{t("sending")}</p>
              ) : (
                <p className="flex flex-wrap items-center gap-x-3 text-xs text-destructive">
                  <span>{o.error ?? t("notSent")}</span>
                  <button type="button" className="inline-flex items-center gap-1 font-semibold hover:underline" onClick={() => send(o.body, o.parentId, o.tempId)}>
                    <RotateCcw className="size-3" aria-hidden /> {t("retry")}
                  </button>
                  <button type="button" className="font-semibold text-muted-foreground hover:underline" onClick={() => setOutbox((x) => x.filter((y) => y.tempId !== o.tempId))}>
                    {t("discard")}
                  </button>
                </p>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} className="h-px" />
      </div>

      <div className="sticky bottom-0 z-10 -mx-1 bg-gradient-to-t from-background from-70% to-transparent px-1 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-4">
        {unseen > 0 && !atBottom && (
          <div className="pointer-events-none absolute inset-x-0 -top-8 flex justify-center">
            <Button
              size="sm"
              className="pointer-events-auto h-8 gap-1.5 rounded-full shadow-lg"
              onClick={() => {
                setUnseen(0);
                scrollToBottom();
              }}
            >
              <ArrowDown className="size-3.5" aria-hidden />
              {t("newMessages", { count: unseen })}
            </Button>
          </div>
        )}
        {canPost ? (
          <Composer
            threadId={threadId}
            placeholder={tt("placeholder")}
            members={members}
            viewerId={viewerId}
            replyTo={replyTo ? { name: nameOf(replyTo), body: replyTo.body } : null}
            onCancelReply={() => setReplyTo(null)}
            onSend={(body) => {
              const parentId = replyTo ? replyTo.parentId ?? replyTo.id : null;
              setReplyTo(null);
              void send(body, parentId);
            }}
          />
        ) : (
          <p className="rounded-xl border bg-muted/40 px-4 py-3 text-center text-sm text-muted-foreground">
            {viewerId ? tt("readOnly") : t("signInToReply")}
          </p>
        )}
      </div>

      <ConfirmDialog
        open={!!confirmDelete}
        onOpenChange={(o) => !o && setConfirmDelete(null)}
        title={t("deleteTitle")}
        body={t("deleteBody")}
        confirmLabel={t("delete")}
        onConfirm={async () => {
          if (!confirmDelete) return;
          const res = await deleteComment(confirmDelete.id);
          if (!res.ok) toast.error(res.error ?? t("deleteFailed"));
          await mutate();
        }}
      />
    </div>
  );
}

// ─── One message ─────────────────────────────────────────────────────────────

function ChatAvatar({ name, image }: { name: string; image?: string | null }) {
  return (
    <Avatar className="size-8 shrink-0">
      {image && <AvatarImage src={image} alt="" />}
      <AvatarFallback className="bg-ccm-water/15 text-xs font-semibold text-ccm-sea">{name.slice(0, 1).toUpperCase()}</AvatarFallback>
    </Avatar>
  );
}

function MessageRow({
  m,
  name,
  image,
  startsRun,
  time,
  fullTime,
  parent,
  onQuoteClick,
  usernames,
  selected,
  highlighted,
  editing,
  canPost,
  onSelect,
  onReact,
  onReply,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  onCopyLink,
}: {
  m: CommentDTO;
  name: string;
  image?: string | null;
  startsRun: boolean;
  time: string;
  fullTime: string;
  parent: { found: boolean; name: string; body: string } | null;
  onQuoteClick: () => void;
  usernames: ReadonlySet<string>;
  selected: boolean;
  highlighted: boolean;
  editing: boolean;
  canPost: boolean;
  onSelect: () => void;
  onReact: (emoji: string) => void;
  onReply: () => void;
  onEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: (body: string) => Promise<boolean>;
  onDelete: () => void;
  onCopyLink: () => void;
}) {
  const t = useTranslations("threadChat");
  const parts = useMemo(() => splitBody(m.body, usernames), [m.body, usernames]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toolbarVisible = selected || pickerOpen || menuOpen;

  return (
    <div
      id={`msg-${m.id}`}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a,button,textarea,[role=menu]")) return;
        onSelect();
      }}
      className={cn(
        "group relative -mx-2 flex gap-3 rounded-lg px-2 py-0.5 transition-colors duration-500",
        startsRun && "mt-3",
        selected ? "bg-muted/50" : "hover:bg-muted/40",
        highlighted && "bg-ccm-amber/20"
      )}
    >
      <div className="w-8 shrink-0">
        {startsRun ? (
          <ChatAvatar name={name} image={image} />
        ) : (
          <time
            dateTime={m.createdAt}
            title={fullTime}
            className="invisible block pt-1 text-end text-[10px] tabular-nums leading-5 text-muted-foreground group-hover:visible"
          >
            {time}
          </time>
        )}
      </div>

      <div className="min-w-0 flex-1 pe-1">
        {startsRun && (
          <p className="flex items-baseline gap-2">
            <span className="truncate text-sm font-semibold text-foreground">
              <bdi>{name}</bdi>
            </span>
            <time dateTime={m.createdAt} title={fullTime} className="shrink-0 text-xs text-muted-foreground">
              {time}
            </time>
          </p>
        )}

        {parent && (
          <button
            type="button"
            onClick={onQuoteClick}
            disabled={!parent.found}
            className="my-1 flex max-w-full items-start gap-1.5 rounded-md border-s-2 border-ccm-water/60 bg-muted/50 px-2 py-1 text-start font-body text-xs font-normal text-muted-foreground enabled:hover:bg-muted"
          >
            <CornerUpLeft className="mt-0.5 size-3 shrink-0 rtl:-scale-x-100" aria-hidden />
            {parent.found ? (
              <span className="line-clamp-2 min-w-0">
                <span className="font-semibold text-foreground/80">
                  <bdi>{parent.name}</bdi>
                </span>{" "}
                <bdi>{parent.body}</bdi>
              </span>
            ) : (
              <span>{t("replyToEarlier")}</span>
            )}
          </button>
        )}

        {editing ? (
          <EditBox initial={m.body} onCancel={onCancelEdit} onSave={onSaveEdit} />
        ) : (
          <p dir="auto" className="whitespace-pre-wrap break-words text-start text-[0.9375rem] leading-relaxed text-foreground">
            {parts.map((p, i) =>
              p.type === "link" ? (
                <a key={i} href={p.value} target="_blank" rel="noopener noreferrer nofollow" className="break-all text-ccm-sea underline underline-offset-2 hover:text-ccm-midnight">
                  {p.value}
                </a>
              ) : p.type === "mention" ? (
                <span key={i} className="rounded bg-ccm-water/15 px-0.5 font-semibold text-ccm-sea">
                  @{p.value}
                </span>
              ) : (
                <span key={i}>{p.value}</span>
              )
            )}
            {m.editedAt && <span className="ms-1 text-xs text-muted-foreground">({t("edited")})</span>}
          </p>
        )}

        {m.status === "PENDING" && <p className="text-xs text-muted-foreground">{t("pendingReview")}</p>}

        {m.reactions.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {m.reactions.map((r) => (
              <button
                key={r.emoji}
                type="button"
                disabled={!canPost}
                onClick={() => onReact(r.emoji)}
                aria-pressed={r.mine}
                aria-label={t("reactionLabel", { emoji: r.emoji, count: r.count })}
                className={cn(
                  "inline-flex h-6 items-center gap-1 rounded-full border px-2 text-xs tabular-nums transition-colors",
                  r.mine ? "border-ccm-water/60 bg-ccm-water/15 text-ccm-midnight" : "bg-background text-muted-foreground enabled:hover:bg-muted"
                )}
              >
                <span aria-hidden>{r.emoji}</span>
                {r.count}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Hover (or tap) toolbar */}
      {!editing && (
        <div
          className={cn(
            "absolute -top-4 end-2 z-[2] flex items-center gap-0.5 rounded-lg border bg-background p-0.5 shadow-sm transition-opacity",
            toolbarVisible ? "opacity-100" : "pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
          )}
        >
          {canPost && (
            <>
              {QUICK_REACTIONS.slice(0, 3).map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => onReact(e)}
                  aria-label={t("reactWith", { emoji: e })}
                  className="hidden size-7 place-items-center rounded-md text-sm hover:bg-muted sm:grid"
                >
                  {e}
                </button>
              ))}
              <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
                <PopoverTrigger asChild>
                  <button type="button" aria-label={t("addReaction")} className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                    <SmilePlus className="size-4" />
                  </button>
                </PopoverTrigger>
                <PopoverContent align="end" className="flex w-auto gap-1 p-1">
                  {QUICK_REACTIONS.map((e) => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => {
                        onReact(e);
                        setPickerOpen(false);
                      }}
                      aria-label={t("reactWith", { emoji: e })}
                      className="grid size-9 place-items-center rounded-md text-lg hover:bg-muted"
                    >
                      {e}
                    </button>
                  ))}
                </PopoverContent>
              </Popover>
              <button type="button" onClick={onReply} aria-label={t("reply")} title={t("reply")} className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                <CornerUpLeft className="size-4 rtl:-scale-x-100" />
              </button>
            </>
          )}
          <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label={t("moreActions")} className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                <MoreHorizontal className="size-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={onCopyLink}>
                <Link2 className="me-2 size-4" aria-hidden />
                {t("copyLink")}
              </DropdownMenuItem>
              {m.mine && (
                <>
                  <DropdownMenuItem onSelect={onEdit}>
                    <Pencil className="me-2 size-4" aria-hidden />
                    {t("edit")}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={onDelete} className="text-destructive focus:text-destructive">
                    <Trash2 className="me-2 size-4" aria-hidden />
                    {t("delete")}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  );
}

function EditBox({ initial, onCancel, onSave }: { initial: string; onCancel: () => void; onSave: (body: string) => Promise<boolean> }) {
  const t = useTranslations("threadChat");
  const [val, setVal] = useState(initial);
  const [busy, setBusy] = useState(false);
  const save = async () => {
    const body = val.trim();
    if (!body || busy) return;
    if (body === initial.trim()) return onCancel();
    setBusy(true);
    await onSave(body);
    setBusy(false);
  };
  return (
    <div className="my-1 space-y-2">
      <textarea
        autoFocus
        // Editing continues where your text ends.
        onFocus={(e) => {
          const end = e.currentTarget.value.length;
          e.currentTarget.setSelectionRange(end, end);
        }}
        dir="auto"
        value={val}
        maxLength={MESSAGE_MAX}
        rows={Math.min(8, Math.max(2, val.split("\n").length))}
        aria-label={t("edit")}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            void save();
          }
          if (e.key === "Escape") onCancel();
        }}
        className="w-full resize-none rounded-lg border bg-background px-3 py-2 text-[0.9375rem] outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/40"
      />
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Button size="sm" onClick={save} disabled={busy || !val.trim()}>
          {t("save")}
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>
          {t("cancel")}
        </Button>
        <span className="hidden sm:inline">{t("editHint")}</span>
      </div>
    </div>
  );
}

// ─── Message box ─────────────────────────────────────────────────────────────

function Composer({
  threadId,
  placeholder,
  members,
  viewerId,
  replyTo,
  onCancelReply,
  onSend,
}: {
  threadId: string;
  placeholder: string;
  members: ChatMember[];
  viewerId: string | null;
  replyTo: { name: string; body: string } | null;
  onCancelReply: () => void;
  onSend: (body: string) => void;
}) {
  const t = useTranslations("threadChat");
  const [body, setBody] = useState(() => readDraft(threadId));
  const [mention, setMention] = useState<{ start: number; query: string } | null>(null);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLTextAreaElement>(null);
  // Phones: Enter is a new line and the send button sends (as in messaging apps).
  const coarse = useMediaQuery("(pointer: coarse)");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [body]);
  useEffect(() => writeDraft(threadId, body), [threadId, body]);
  useEffect(() => {
    if (replyTo) ref.current?.focus();
  }, [replyTo]);

  const others = members.filter((m) => m.userId !== viewerId);
  const candidates = mention ? matchMentionables(others, mention.query) : [];
  const listOpen = !!mention && candidates.length > 0;

  const syncMention = () => {
    const el = ref.current;
    if (!el) return;
    setMention(el.selectionStart === el.selectionEnd ? mentionAt(el.value, el.selectionStart) : null);
    setActive(0);
  };
  const pick = (username: string) => {
    const el = ref.current;
    if (!el || !mention) return;
    const next = insertMention(body, mention, username);
    setBody(next.text);
    setMention(null);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(next.caret, next.caret);
    });
  };
  const submit = () => {
    const text = body.trim();
    if (!text) return;
    onSend(text);
    setBody("");
    setMention(null);
    ref.current?.focus();
  };

  return (
    <div className="relative rounded-xl border bg-background shadow-sm focus-within:ring-2 focus-within:ring-ccm-water/30">
      {listOpen && (
        <ul
          id={`mentions-${threadId}`}
          role="listbox"
          aria-label={t("mentionSuggestions")}
          className="absolute bottom-full start-0 z-20 mb-2 w-72 max-w-full overflow-hidden rounded-lg border bg-popover p-1 shadow-lg"
        >
          {candidates.map((c, i) => (
            <li
              key={c.userId}
              id={`mention-opt-${c.userId}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(c.username);
              }}
              onMouseEnter={() => setActive(i)}
              className={cn("flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm", i === active && "bg-muted")}
            >
              <Avatar className="size-6">
                {c.image && <AvatarImage src={c.image} alt="" />}
                <AvatarFallback className="text-[10px]">{c.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate">
                <bdi>{c.name}</bdi>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground" dir="ltr">
                @{c.username}
              </span>
            </li>
          ))}
        </ul>
      )}

      {replyTo && (
        <div className="flex items-start gap-2 border-b px-3 py-2 text-xs">
          <CornerUpLeft className="mt-0.5 size-3.5 shrink-0 text-ccm-sea rtl:-scale-x-100" aria-hidden />
          <p className="line-clamp-2 min-w-0 flex-1 text-muted-foreground">
            {t.rich("replyingTo", {
              name: () => (
                <span className="font-semibold text-foreground">
                  <bdi>{replyTo.name}</bdi>
                </span>
              ),
            })}{" "}
            <bdi>{replyTo.body}</bdi>
          </p>
          <button type="button" onClick={onCancelReply} aria-label={t("cancelReply")} className="shrink-0 rounded p-0.5 text-muted-foreground hover:text-foreground">
            <X className="size-3.5" />
          </button>
        </div>
      )}

      <div className="flex items-end gap-2 p-2">
        <textarea
          ref={ref}
          dir="auto"
          rows={1}
          value={body}
          maxLength={MESSAGE_MAX}
          placeholder={placeholder}
          aria-label={placeholder}
          aria-autocomplete="list"
          aria-controls={listOpen ? `mentions-${threadId}` : undefined}
          aria-activedescendant={listOpen ? `mention-opt-${candidates[active]?.userId}` : undefined}
          onChange={(e) => {
            setBody(e.target.value);
            requestAnimationFrame(syncMention);
          }}
          onClick={syncMention}
          onKeyUp={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home" || e.key === "End") syncMention();
          }}
          onBlur={() => setMention(null)}
          onKeyDown={(e) => {
            if (listOpen) {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const n = candidates.length;
                setActive((a) => (a + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
                return;
              }
              if (e.key === "Enter" || e.key === "Tab") {
                e.preventDefault();
                pick(candidates[active].username);
                return;
              }
              if (e.key === "Escape") {
                e.preventDefault();
                setMention(null);
                return;
              }
            }
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && !coarse) {
              e.preventDefault();
              submit();
            }
            if (e.key === "Escape" && replyTo) onCancelReply();
          }}
          className="max-h-[220px] min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-[0.9375rem] leading-relaxed outline-none placeholder:text-muted-foreground"
        />
        <Button size="icon" className="size-9 shrink-0 rounded-lg" onClick={submit} disabled={!body.trim()} aria-label={t("send")}>
          <SendHorizontal className="size-4 rtl:-scale-x-100" />
        </Button>
      </div>
      <p className="hidden justify-between gap-3 px-3 pb-2 text-[11px] text-muted-foreground sm:flex">
        <span>{t("composerHint")}</span>
        {body.length > MESSAGE_MAX - 400 && (
          <span className="tabular-nums">
            {body.length}/{MESSAGE_MAX}
          </span>
        )}
      </p>
    </div>
  );
}
