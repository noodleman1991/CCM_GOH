"use client";

import { forwardRef, useImperativeHandle, useState } from "react";
import { Extension, type Editor, type Range } from "@tiptap/core";
import Suggestion from "@tiptap/suggestion";
import { PluginKey } from "@tiptap/pm/state";
import type { LucideIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { suggestionPopup, type SuggestionListHandle } from "./suggestion-popup";

// ─── Slash menu ──────────────────────────────────────────────────────────────

export type SlashItem = {
  id: string;
  title: string;
  hint: string;
  icon: LucideIcon;
  /** Extra words that should match when typing after "/". */
  keywords?: string[];
  group: string;
  run: (editor: Editor, range: Range) => void;
};

/** Pressing Up/Down/Enter in a list; shared by both menus. */
function useListKeys<T>(items: T[], pick: (item: T) => void) {
  const [index, setIndex] = useState(0);
  const [lastItems, setLastItems] = useState(items);
  if (items !== lastItems) {
    setLastItems(items);
    setIndex(0);
  }
  const onKeyDown = ({ event }: { event: KeyboardEvent }) => {
    if (items.length === 0) return false;
    if (event.key === "ArrowDown") {
      setIndex((i) => (i + 1) % items.length);
      return true;
    }
    if (event.key === "ArrowUp") {
      setIndex((i) => (i - 1 + items.length) % items.length);
      return true;
    }
    if (event.key === "Enter" || event.key === "Tab") {
      const item = items[index];
      if (item) pick(item);
      return true;
    }
    return false;
  };
  return { index, setIndex, onKeyDown };
}

const SlashList = forwardRef<SuggestionListHandle, { items: SlashItem[]; command: (item: SlashItem) => void }>(
  function SlashList({ items, command }, ref) {
    const { index, setIndex, onKeyDown } = useListKeys(items, command);
    useImperativeHandle(ref, () => ({ onKeyDown }));
    if (items.length === 0) return null;
    // Group headers only while the list is in its grouped order (no query).
    const grouped = items.every(
      (it, k) => k === 0 || it.group === items[k - 1].group || !items.slice(0, k).some((p) => p.group === it.group)
    );
    return (
      <div
        role="listbox"
        className="max-h-80 w-72 overflow-y-auto rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg"
      >
        {items.map((item, i) => {
          const Icon = item.icon;
          const header = grouped && (i === 0 || items[i - 1].group !== item.group) ? item.group : null;
          return (
            <div key={item.id}>
              {header && (
                <p className="px-2 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {header}
                </p>
              )}
              <button
                type="button"
                role="option"
                aria-selected={i === index}
                onMouseEnter={() => setIndex(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  command(item);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-start",
                  i === index && "bg-accent"
                )}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-md border bg-background">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{item.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">{item.hint}</span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
    );
  }
);

/**
 * Filter + rank for the typed query: title prefix, then title/word match,
 * then keyword match ("/ta" → Table before To-do's "task" keyword).
 * Without a query the grouped order is kept.
 */
export function rankSlashItems<T extends Pick<SlashItem, "id" | "title" | "keywords">>(items: T[], query: string): T[] {
  const q = query.toLowerCase().trim();
  if (!q) return items;
  const score = (it: T) => {
    const title = it.title.toLowerCase();
    if (title.startsWith(q)) return 0;
    if (title.split(/\s+/).some((w) => w.startsWith(q)) || it.id.toLowerCase().startsWith(q)) return 1;
    if (title.includes(q)) return 2;
    if (it.keywords?.some((k) => k.toLowerCase().startsWith(q))) return 3;
    if (it.keywords?.some((k) => k.toLowerCase().includes(q))) return 4;
    return -1;
  };
  return items
    .map((it, i) => ({ it, i, s: score(it) }))
    .filter((x) => x.s >= 0)
    .sort((a, b) => a.s - b.s || a.i - b.i)
    .map((x) => x.it);
}

/** "/" anywhere (after a space or at line start) opens the block menu. */
export const SlashCommands = Extension.create<{ getItems: () => SlashItem[] }>({
  name: "docSlashCommands",
  addOptions() {
    return { getItems: () => [] };
  },
  addProseMirrorPlugins() {
    const getItems = this.options.getItems;
    return [
      Suggestion<SlashItem>({
        editor: this.editor,
        pluginKey: new PluginKey("docSlashCommands"),
        char: "/",
        allowSpaces: false,
        startOfLine: false,
        items: ({ query }) => rankSlashItems(getItems(), query),
        command: ({ editor, range, props }) => props.run(editor, range),
        render: suggestionPopup<SlashItem>(SlashList),
      }),
    ];
  },
});

// ─── @mentions ───────────────────────────────────────────────────────────────

export type MentionCandidate = { id: string; label: string; image: string | null; username: string | null };

export const MentionList = forwardRef<
  SuggestionListHandle,
  { items: MentionCandidate[]; command: (item: { id: string; label: string }) => void }
>(function MentionList({ items, command }, ref) {
  const pick = (m: MentionCandidate) => command({ id: m.id, label: m.label });
  const { index, setIndex, onKeyDown } = useListKeys(items, pick);
  useImperativeHandle(ref, () => ({ onKeyDown }));
  if (items.length === 0) return null;
  return (
    <div role="listbox" className="w-64 rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg">
      {items.map((m, i) => (
        <button
          key={m.id}
          type="button"
          role="option"
          aria-selected={i === index}
          onMouseEnter={() => setIndex(i)}
          onMouseDown={(e) => {
            e.preventDefault();
            pick(m);
          }}
          className={cn("flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-sm", i === index && "bg-accent")}
        >
          <Avatar className="size-6">
            {m.image && <AvatarImage src={m.image} alt="" />}
            <AvatarFallback className="text-[10px]">{m.label.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <span className="min-w-0 flex-1 truncate">
            <bdi>{m.label}</bdi>
          </span>
          {m.username && <span className="truncate text-xs text-muted-foreground">@{m.username}</span>}
        </button>
      ))}
    </div>
  );
});

export const mentionSuggestionRender = suggestionPopup<MentionCandidate>(MentionList as never);
