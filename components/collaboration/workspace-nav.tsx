"use client";

import { useState, type ReactNode } from "react";
import useSWR, { useSWRConfig } from "swr";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  ArrowLeft,
  BookText,
  ChevronDown,
  FileText,
  Film,
  Globe,
  House,
  ListTodo,
  Lock,
  MessagesSquare,
  Package,
  Plus,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { createThread } from "@/lib/actions/collaboration";
import { jsonFetcher } from "@/lib/swr";
import { LIMITS } from "@/lib/validation/limits";
import { cn } from "@/lib/utils";
import { docPlainText } from "@/lib/collaboration/doc-content";
import type { WorkspaceFocus, WorkspaceTab } from "@/lib/collaboration/links";
import { threadSeenAt } from "./thread-chat";

/** How many docs / threads show before "Show all". */
const VISIBLE = 6;

type NavThread = {
  id: string;
  title: string;
  last: { authorId: string | null; createdAt: string } | null;
};

export type WorkspaceNavProps = {
  collaborationId: string;
  title: string;
  visibility: "PUBLIC" | "MEMBERS";
  section: WorkspaceTab;
  focus: WorkspaceFocus;
  hrefFor: (tab: WorkspaceTab, focus?: WorkspaceFocus) => string;
  go: (tab: WorkspaceTab, focus?: WorkspaceFocus) => void;
  docs: { id: string; title: string; content?: unknown }[];
  members: { userId: string; name: string; image: string | null }[];
  memberCount: number;
  /** Things waiting on the viewer (the Home badge). */
  attentionCount: number;
  viewerId: string | null;
  canEdit: boolean;
  canPost: boolean;
  canInvite: boolean;
  onNewDoc: () => void;
  /** Called after any navigation (closes the phone drawer). */
  onNavigate?: () => void;
};

/**
 * The workspace's own navigation: the things in it, by name. Docs and
 * threads are listed directly (one click to the doc you want, not
 * Docs → list → doc), the plan, outputs and library sit one click away,
 * and the people are at the bottom. A side panel on wide screens, the same
 * panel in a drawer on phones.
 */
export function WorkspaceNav(props: WorkspaceNavProps) {
  const {
    collaborationId,
    title,
    visibility,
    section,
    focus,
    hrefFor,
    go,
    docs,
    members,
    memberCount,
    attentionCount,
    viewerId,
    canEdit,
    canPost,
    canInvite,
    onNewDoc,
    onNavigate,
  } = props;
  const t = useTranslations("collaboration");
  const td = useTranslations("docs");
  const tt = useTranslations("threads");

  const threadsKey = `/api/collaborations/${collaborationId}/threads`;
  const { data } = useSWR<{ threads: NavThread[] }>(threadsKey, jsonFetcher, {
    refreshInterval: 20000,
    revalidateOnFocus: true,
  });
  const { mutate } = useSWRConfig();
  const threads = data?.threads ?? [];

  const [allDocs, setAllDocs] = useState(false);
  const [allThreads, setAllThreads] = useState(false);
  const [naming, setNaming] = useState(false);
  const [threadTitle, setThreadTitle] = useState("");

  const navigate = (tab: WorkspaceTab, f: WorkspaceFocus = {}) => {
    go(tab, f);
    onNavigate?.();
  };

  const startThread = async () => {
    const next = threadTitle.trim();
    if (!next) {
      setNaming(false);
      return;
    }
    const res = await createThread(collaborationId, next);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setThreadTitle("");
    setNaming(false);
    await mutate(threadsKey);
    navigate("threads", { thread: res.id });
  };

  const unread = (th: NavThread) => {
    if (!th.last || th.last.authorId === viewerId) return false;
    const seen = threadSeenAt(th.id);
    return !seen || seen < th.last.createdAt;
  };

  const shownDocs = allDocs ? docs : docs.slice(0, VISIBLE);
  const shownThreads = allThreads ? threads : threads.slice(0, VISIBLE);
  const faces = members.slice(0, 4);

  return (
    <nav aria-label={t("nav.sections")} className="flex h-full min-h-0 flex-col">
      <div className="px-3 pb-3 pt-4">
        <Link
          href="/collaborations"
          onClick={onNavigate}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 rtl:-scale-x-100" aria-hidden />
          {t("nav.allWorkspaces")}
        </Link>
        <p className="mt-2 flex items-start gap-2 px-1.5">
          <span className="line-clamp-2 min-w-0 font-heading text-base font-bold leading-snug text-ccm-midnight">
            <bdi>{title || t("untitledWorkspace")}</bdi>
          </span>
          {visibility === "PUBLIC" ? (
            <Globe className="mt-1 size-3.5 shrink-0 text-muted-foreground" aria-label={t("public")} />
          ) : (
            <Lock className="mt-1 size-3.5 shrink-0 text-muted-foreground" aria-label={t("members")} />
          )}
        </p>
      </div>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        <ul className="space-y-0.5">
          <NavItem
            icon={House}
            label={t("nav.home")}
            href={hrefFor("overview")}
            active={section === "overview"}
            onSelect={() => navigate("overview")}
            badge={attentionCount > 0 ? attentionCount : undefined}
            badgeLabel={t("nav.waitingOnYou", { count: attentionCount })}
          />
          <NavItem
            icon={ListTodo}
            label={t("nav.plan")}
            href={hrefFor("plan")}
            active={section === "plan"}
            onSelect={() => navigate("plan")}
          />
          <NavItem
            icon={Package}
            label={t("nav.outputs")}
            href={hrefFor("outputs")}
            active={section === "outputs"}
            onSelect={() => navigate("outputs")}
          />
        </ul>

        <NavGroup
          label={t("nav.docs")}
          onLabel={() => navigate("docs")}
          labelActive={section === "docs" && !focus.doc}
          addLabel={td("newDoc")}
          onAdd={canEdit ? () => { onNewDoc(); onNavigate?.(); } : undefined}
        >
          {docs.length === 0 ? (
            <EmptyLine>{t("nav.noDocs")}</EmptyLine>
          ) : (
            <ul className="space-y-0.5">
              {shownDocs.map((d) => (
                <NavItem
                  key={d.id}
                  icon={BookText}
                  label={d.title || docPlainText(d.content, 60) || td("untitled")}
                  muted={!d.title}
                  href={hrefFor("docs", { doc: d.id })}
                  active={section === "docs" && focus.doc === d.id}
                  onSelect={() => navigate("docs", { doc: d.id })}
                />
              ))}
            </ul>
          )}
          {docs.length > VISIBLE && (
            <ShowAll open={allDocs} onToggle={() => setAllDocs((v) => !v)} count={docs.length} />
          )}
        </NavGroup>

        <NavGroup
          label={t("nav.threads")}
          onLabel={() => navigate("threads")}
          labelActive={section === "threads" && !focus.thread}
          addLabel={tt("start")}
          onAdd={canPost ? () => setNaming(true) : undefined}
        >
          {naming && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void startThread();
              }}
              className="mb-1"
            >
              <input
                autoFocus
                value={threadTitle}
                maxLength={LIMITS.collaboration.thread}
                onChange={(e) => setThreadTitle(e.target.value)}
                onBlur={() => !threadTitle.trim() && setNaming(false)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setThreadTitle("");
                    setNaming(false);
                  }
                }}
                placeholder={tt("titlePlaceholder")}
                aria-label={tt("titlePlaceholder")}
                className="h-8 w-full rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/50"
              />
            </form>
          )}
          {threads.length === 0 && !naming ? (
            <EmptyLine>{t("nav.noThreads")}</EmptyLine>
          ) : (
            <ul className="space-y-0.5">
              {shownThreads.map((th) => (
                <NavItem
                  key={th.id}
                  icon={MessagesSquare}
                  label={th.title}
                  href={hrefFor("threads", { thread: th.id })}
                  active={section === "threads" && focus.thread === th.id}
                  onSelect={() => navigate("threads", { thread: th.id })}
                  dot={unread(th)}
                  dotLabel={tt("new")}
                />
              ))}
            </ul>
          )}
          {threads.length > VISIBLE && (
            <ShowAll open={allThreads} onToggle={() => setAllThreads((v) => !v)} count={threads.length} />
          )}
        </NavGroup>

        <NavGroup label={t("nav.library")}>
          <ul className="space-y-0.5">
            <NavItem
              icon={FileText}
              label={t("nav.files")}
              href={hrefFor("files")}
              active={section === "files"}
              onSelect={() => navigate("files")}
            />
            <NavItem
              icon={Film}
              label={t("nav.media")}
              href={hrefFor("media")}
              active={section === "media"}
              onSelect={() => navigate("media")}
            />
          </ul>
        </NavGroup>
      </div>

      {/* The people, always in view. */}
      <div className="border-t p-3">
        <Link
          href={hrefFor("members")}
          scroll={false}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            navigate("members");
          }}
          aria-current={section === "members" ? "page" : undefined}
          className={cn(
            "flex min-h-10 items-center gap-2.5 rounded-lg px-2 transition-colors hover:bg-muted",
            section === "members" && "bg-ccm-sky/25"
          )}
        >
          <span className="flex -space-x-1.5 rtl:space-x-reverse">
            {faces.map((m) => (
              <Avatar key={m.userId} className="size-6 border-2 border-background">
                {m.image && <AvatarImage src={m.image} alt="" />}
                <AvatarFallback className="text-[10px]">{m.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
            ))}
          </span>
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-ccm-midnight">
            {t("membersCount", { count: memberCount })}
          </span>
        </Link>
        {canInvite && (
          <button
            type="button"
            onClick={() => navigate("members")}
            className="mt-1 flex min-h-9 w-full items-center gap-2 rounded-lg px-2 text-sm font-medium text-ccm-sea transition-colors hover:bg-muted"
          >
            <UserPlus className="size-4" aria-hidden />
            {t("invitePeople")}
          </button>
        )}
      </div>
    </nav>
  );
}

function NavItem({
  icon: Icon,
  label,
  href,
  active,
  onSelect,
  muted,
  badge,
  badgeLabel,
  dot,
  dotLabel,
}: {
  icon: LucideIcon;
  label: string;
  href: string;
  active: boolean;
  onSelect: () => void;
  muted?: boolean;
  badge?: number;
  badgeLabel?: string;
  dot?: boolean;
  dotLabel?: string;
}) {
  return (
    <li>
      <Link
        href={href}
        scroll={false}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          onSelect();
        }}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group flex min-h-9 items-center gap-2.5 rounded-lg px-2 text-sm transition-colors lg:min-h-8",
          active
            ? "bg-ccm-sky/25 font-medium text-ccm-midnight"
            : "text-foreground/80 hover:bg-muted hover:text-foreground"
        )}
      >
        <Icon
          className={cn("size-4 shrink-0", active ? "text-ccm-sea" : "text-muted-foreground group-hover:text-foreground")}
          aria-hidden
        />
        <span className={cn("min-w-0 flex-1 truncate", muted && "italic text-muted-foreground")}>
          <bdi>{label}</bdi>
        </span>
        {dot && (
          <span className="size-2 shrink-0 rounded-full bg-ccm-water" role="status" aria-label={dotLabel} />
        )}
        {badge !== undefined && (
          <span
            className="shrink-0 rounded-full bg-ccm-amber/25 px-1.5 text-[11px] font-semibold tabular-nums text-ccm-midnight"
            aria-label={badgeLabel}
          >
            {badge}
          </span>
        )}
      </Link>
    </li>
  );
}

function NavGroup({
  label,
  onLabel,
  labelActive,
  addLabel,
  onAdd,
  children,
}: {
  label: string;
  /** The group's name opens its overview (all docs, all threads). */
  onLabel?: () => void;
  labelActive?: boolean;
  addLabel?: string;
  onAdd?: () => void;
  children: ReactNode;
}) {
  // No letter-spacing in Arabic (it pulls the joined letters apart).
  const heading = "text-[11px] font-semibold uppercase tracking-wide rtl:text-xs rtl:tracking-normal";
  return (
    <section>
      <div className="mb-1 flex min-h-7 items-center gap-1 px-2">
        {onLabel ? (
          <button
            type="button"
            onClick={onLabel}
            aria-current={labelActive ? "page" : undefined}
            className={cn(
              heading,
              "rounded-sm transition-colors hover:text-foreground",
              labelActive ? "text-ccm-sea" : "text-muted-foreground"
            )}
          >
            {label}
          </button>
        ) : (
          <h3 className={cn(heading, "text-muted-foreground")}>{label}</h3>
        )}
        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            aria-label={addLabel}
            title={addLabel}
            className="ms-auto grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function ShowAll({ open, onToggle, count }: { open: boolean; onToggle: () => void; count: number }) {
  const t = useTranslations("collaboration");
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="mt-0.5 flex min-h-8 w-full items-center gap-2 rounded-lg px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden />
      {open ? t("nav.showFewer") : t("nav.showAll", { count })}
    </button>
  );
}

function EmptyLine({ children }: { children: ReactNode }) {
  return <p className="px-2 py-1 text-xs text-muted-foreground">{children}</p>;
}
