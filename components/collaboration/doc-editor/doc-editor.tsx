"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import { Placeholder } from "@tiptap/extensions";
import { TaskList, TaskItem } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import Highlight from "@tiptap/extension-highlight";
import Typography from "@tiptap/extension-typography";
import Mention from "@tiptap/extension-mention";
import { toast } from "sonner";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Code,
  Highlighter,
  Link2,
  MessageSquarePlus,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
  List,
  ListOrdered,
  ListChecks,
  Quote,
  Info,
  SquareCode,
  Minus,
  Table as TableIcon,
  Image as ImageIcon,
  SquarePlay,
  Check,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EditorImage } from "@/components/forms/editor/nodes/image-node";
import { Youtube } from "@/components/forms/editor/nodes/youtube-node";
import { InfoBox } from "@/components/forms/editor/nodes/info-box-node";
import { uploadEditorImage, ImageUploadError } from "@/components/forms/editor/upload";
import { looksLikeMarkdown, markdownToTiptap } from "@/components/forms/editor/markdown-paste";
import { portableTextToTiptap } from "@/components/forms/editor/pt-convert";
import { isTiptapDoc, type TiptapDoc } from "@/lib/collaboration/doc-content";
import { CommentMark } from "./comment-mark";
import { SlashCommands, mentionSuggestionRender, type MentionCandidate, type SlashItem } from "./menus";
import "./doc-editor.css";

/** Stored content (editor JSON, or a legacy Portable Text array) → editor JSON. */
export function toEditorDoc(content: unknown): TiptapDoc {
  if (isTiptapDoc(content)) return content;
  if (Array.isArray(content)) return portableTextToTiptap(content) as TiptapDoc;
  return { type: "doc", content: [] };
}

export type DocEditorHandle = {
  editor: Editor | null;
};

/**
 * The workspace doc editor: a calm, wide writing canvas with
 * - "/" for blocks (headings, to-dos, tables, callouts, code, images, video),
 * - a formatting bar on selection (incl. Comment, ⌘⌥M),
 * - @mentions of workspace members (they're notified on save),
 * - Markdown paste and image paste/drop,
 * - comment threads anchored to text (the mark holds the thread id).
 * Read-only viewers get the same renderer with editing off.
 */
export function DocEditor({
  content,
  editable,
  collaborationId,
  members,
  onChange,
  onCommentRequest,
  onCommentClick,
  activeCommentId,
  onReady,
  className,
}: {
  content: unknown;
  editable: boolean;
  collaborationId: string;
  members: MentionCandidate[];
  onChange?: (doc: TiptapDoc) => void;
  /** User asked to comment on the current selection (bubble menu / ⌘⌥M). */
  onCommentRequest?: (sel: { from: number; to: number; quote: string }) => void;
  onCommentClick?: (commentId: string) => void;
  activeCommentId?: string | null;
  onReady?: (editor: Editor) => void;
  className?: string;
}) {
  const t = useTranslations("docEditor");
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const membersRef = useRef(members);
  const onChangeRef = useRef(onChange);
  const onCommentRequestRef = useRef(onCommentRequest);
  const onCommentClickRef = useRef(onCommentClick);
  useEffect(() => {
    membersRef.current = members;
    onChangeRef.current = onChange;
    onCommentRequestRef.current = onCommentRequest;
    onCommentClickRef.current = onCommentClick;
  });
  const editorRef = useRef<Editor | null>(null);
  const lastJson = useRef<string | null>(null);

  const requestComment = (editor: Editor) => {
    const { from, to, empty } = editor.state.selection;
    if (empty || !onCommentRequestRef.current) return false;
    onCommentRequestRef.current({ from, to, quote: editor.state.doc.textBetween(from, to, " ").slice(0, 140) });
    return true;
  };

  const slashItems = useMemo<SlashItem[]>(() => {
    const g = { text: t("groupText"), lists: t("groupLists"), blocks: t("groupBlocks"), media: t("groupMedia") };
    return [
      { id: "text", group: g.text, icon: Pilcrow, title: t("slash.text"), hint: t("slash.textHint"), keywords: ["paragraph", "p"], run: (e, r) => e.chain().focus().deleteRange(r).setParagraph().run() },
      { id: "h1", group: g.text, icon: Heading1, title: t("slash.h1"), hint: t("slash.h1Hint"), keywords: ["heading", "title", "#"], run: (e, r) => e.chain().focus().deleteRange(r).setNode("heading", { level: 1 }).run() },
      { id: "h2", group: g.text, icon: Heading2, title: t("slash.h2"), hint: t("slash.h2Hint"), keywords: ["heading", "##"], run: (e, r) => e.chain().focus().deleteRange(r).setNode("heading", { level: 2 }).run() },
      { id: "h3", group: g.text, icon: Heading3, title: t("slash.h3"), hint: t("slash.h3Hint"), keywords: ["heading", "###"], run: (e, r) => e.chain().focus().deleteRange(r).setNode("heading", { level: 3 }).run() },
      { id: "todo", group: g.lists, icon: ListChecks, title: t("slash.todo"), hint: t("slash.todoHint"), keywords: ["task", "checkbox", "check", "[]"], run: (e, r) => e.chain().focus().deleteRange(r).toggleTaskList().run() },
      { id: "bullets", group: g.lists, icon: List, title: t("slash.bullets"), hint: t("slash.bulletsHint"), keywords: ["ul", "-"], run: (e, r) => e.chain().focus().deleteRange(r).toggleBulletList().run() },
      { id: "numbers", group: g.lists, icon: ListOrdered, title: t("slash.numbers"), hint: t("slash.numbersHint"), keywords: ["ol", "1."], run: (e, r) => e.chain().focus().deleteRange(r).toggleOrderedList().run() },
      { id: "quote", group: g.blocks, icon: Quote, title: t("slash.quote"), hint: t("slash.quoteHint"), keywords: ["blockquote", ">"], run: (e, r) => e.chain().focus().deleteRange(r).toggleBlockquote().run() },
      { id: "callout", group: g.blocks, icon: Info, title: t("slash.callout"), hint: t("slash.calloutHint"), keywords: ["info", "note", "box"], run: (e, r) => e.chain().focus().deleteRange(r).setInfoBox({ variant: "info" }).run() },
      { id: "table", group: g.blocks, icon: TableIcon, title: t("slash.table"), hint: t("slash.tableHint"), keywords: ["grid", "columns"], run: (e, r) => e.chain().focus().deleteRange(r).insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
      { id: "code", group: g.blocks, icon: SquareCode, title: t("slash.code"), hint: t("slash.codeHint"), keywords: ["```", "snippet"], run: (e, r) => e.chain().focus().deleteRange(r).toggleCodeBlock().run() },
      { id: "divider", group: g.blocks, icon: Minus, title: t("slash.divider"), hint: t("slash.dividerHint"), keywords: ["hr", "line", "---"], run: (e, r) => e.chain().focus().deleteRange(r).setHorizontalRule().run() },
      { id: "image", group: g.media, icon: ImageIcon, title: t("slash.image"), hint: t("slash.imageHint"), keywords: ["picture", "photo"], run: (e, r) => { e.chain().focus().deleteRange(r).run(); fileRef.current?.click(); } },
      { id: "video", group: g.media, icon: SquarePlay, title: t("slash.video"), hint: t("slash.videoHint"), keywords: ["youtube"], run: (e, r) => e.chain().focus().deleteRange(r).setYoutube({ videoId: "" }).run() },
    ];
  }, [t]);
  const slashItemsRef = useRef(slashItems);
  useEffect(() => {
    slashItemsRef.current = slashItems;
  }, [slashItems]);

  const uploadImage = async (file: File) => {
    const editor = editorRef.current;
    if (!editor) return;
    setUploading(true);
    try {
      const up = await uploadEditorImage(file, collaborationId);
      editor
        .chain()
        .focus()
        // @ts-expect-error -- EditorImage's extra attrs aren't in tiptap's base SetImageOptions type
        .setImage({ src: up.url, assetRef: up.assetRef, width: up.width, height: up.height, lqip: up.lqip })
        .run();
    } catch (err) {
      toast.error(err instanceof ImageUploadError ? err.message : t("uploadFailed"));
    } finally {
      setUploading(false);
    }
  };

  const editor = useEditor({
    immediatelyRender: false,
    editable,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: { openOnClick: !editable, autolink: true, HTMLAttributes: { class: "text-ccm-sea underline underline-offset-2", rel: "noopener noreferrer nofollow" } },
      }),
      Placeholder.configure({
        placeholder: ({ node }) => (node.type.name === "heading" ? t("placeholderHeading") : t("placeholder")),
      }),
      Typography,
      Highlight.configure({ HTMLAttributes: { class: "doc-highlight" } }),
      TaskList,
      TaskItem.configure({ nested: true }),
      TableKit.configure({ table: { resizable: false, HTMLAttributes: { class: "doc-table" } } }),
      EditorImage.configure({ inline: false, allowBase64: false }),
      Youtube,
      InfoBox,
      CommentMark,
      Mention.configure({
        HTMLAttributes: { class: "doc-mention" },
        renderText: ({ node }) => `@${node.attrs.label ?? node.attrs.id}`,
        renderHTML: ({ options, node }) => ["span", options.HTMLAttributes, `@${node.attrs.label ?? node.attrs.id}`],
        suggestion: {
          items: ({ query }) => {
            const q = query.toLowerCase();
            return membersRef.current
              .filter((m) => m.label.toLowerCase().includes(q) || (m.username ?? "").toLowerCase().includes(q))
              .slice(0, 6);
          },
          render: mentionSuggestionRender as never,
        },
      }),
      SlashCommands.configure({ getItems: () => slashItemsRef.current }),
    ],
    content: toEditorDoc(content),
    onCreate: ({ editor }) => {
      lastJson.current = JSON.stringify(editor.getJSON());
    },
    // Report real changes only: plugins normalise the doc on load with a
    // no-op transaction, which used to trigger a save (bumping the version
    // and making teammates' open copies reload). ProseMirror builds attrs
    // with Object.create(null), which React can't send to a server action,
    // so hand out plain JSON.
    onUpdate: ({ editor }) => {
      const json = JSON.stringify(editor.getJSON());
      const first = lastJson.current === null; // normalisation during creation
      if (first || json === lastJson.current) {
        lastJson.current = json;
        return;
      }
      lastJson.current = json;
      onChangeRef.current?.(JSON.parse(json) as TiptapDoc);
    },
    editorProps: {
      attributes: {
        class: "doc-prose prose prose-slate max-w-none focus:outline-none min-h-[50vh] pb-24",
        "aria-label": t("ariaLabel"),
      },
      handleKeyDown: (_view, event) => {
        // ⌘⌥M / Ctrl+Alt+M — comment on the selection (Google Docs muscle memory).
        if ((event.metaKey || event.ctrlKey) && event.altKey && event.key.toLowerCase() === "m" && editorRef.current) {
          return requestComment(editorRef.current);
        }
        return false;
      },
      handleClick: (view, pos) => {
        const marks = view.state.doc.resolve(pos).marks();
        const comment = marks.find((m) => m.type.name === "comment");
        if (comment?.attrs.commentId) onCommentClickRef.current?.(comment.attrs.commentId as string);
        return false;
      },
      handlePaste: (_view, event) => {
        const files = [...(event.clipboardData?.files ?? [])].filter((f) => f.type.startsWith("image/"));
        if (files.length && editable) {
          void uploadImage(files[0]);
          return true;
        }
        const text = event.clipboardData?.getData("text/plain") ?? "";
        const html = event.clipboardData?.getData("text/html") ?? "";
        if (!html && text && looksLikeMarkdown(text) && editorRef.current) {
          const doc = markdownToTiptap(text);
          if (doc) {
            editorRef.current.chain().focus().insertContent(doc.content).run();
            return true;
          }
        }
        return false;
      },
      handleDrop: (_view, event) => {
        const files = [...(event.dataTransfer?.files ?? [])].filter((f) => f.type.startsWith("image/"));
        if (!files.length || !editable) return false;
        event.preventDefault();
        void uploadImage(files[0]);
        return true;
      },
    },
  });
  useEffect(() => {
    editorRef.current = editor;
    if (editor) onReady?.(editor);
    // onReady is a mount-time callback; re-running it on identity change is noise.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor]);

  useEffect(() => {
    editor?.setEditable(editable);
  }, [editor, editable]);

  return (
    <div className={cn("doc-editor relative", className)}>
      {/* The thread being read in the side panel glows in the text. */}
      {activeCommentId && /^[A-Za-z0-9_-]+$/.test(activeCommentId) && (
        <style>{`.doc-editor mark.doc-comment[data-comment-id="${activeCommentId}"]{background:rgb(251 191 36 / .55);box-shadow:0 2px 0 rgb(217 119 6)}`}</style>
      )}
      {editor && (editable || onCommentRequest) && (
        <BubbleMenu
          editor={editor}
          shouldShow={({ editor: e, state }) => !state.selection.empty && !e.isActive("image") && !e.isActive("youtube")}
          options={{ placement: "top", offset: 8 }}
        >
          <FormatBar
            editor={editor}
            formatting={editable}
            canComment={!!onCommentRequest}
            onComment={() => requestComment(editor)}
          />
        </BubbleMenu>
      )}
      <EditorContent editor={editor} />
      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void uploadImage(f);
          e.target.value = "";
        }}
      />
      {uploading && <p className="text-xs text-muted-foreground">{t("uploading")}</p>}
    </div>
  );
}

/** The selection bar: inline marks, link, turn-into heading, comment. */
function FormatBar({
  editor,
  formatting,
  canComment,
  onComment,
}: {
  editor: Editor;
  /** false for commenters: only the Comment button. */
  formatting: boolean;
  canComment: boolean;
  onComment: () => void;
}) {
  const t = useTranslations("docEditor");
  const [linking, setLinking] = useState(false);
  const [href, setHref] = useState("");

  const commentBtn =
    "flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground";
  const btn = (active: boolean) =>
    cn(
      "grid size-8 place-items-center rounded-md text-foreground/80 transition-colors hover:bg-accent hover:text-foreground",
      active && "bg-accent text-ccm-sea"
    );

  if (linking) {
    const apply = () => {
      const url = href.trim();
      if (!url) editor.chain().focus().extendMarkRange("link").unsetLink().run();
      else editor.chain().focus().extendMarkRange("link").setLink({ href: /^(https?:|mailto:)/i.test(url) ? url : `https://${url}` }).run();
      setLinking(false);
    };
    return (
      <div className="flex items-center gap-1 rounded-xl border bg-popover p-1 shadow-lg">
        <input
          autoFocus
          value={href}
          onChange={(e) => setHref(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); apply(); }
            if (e.key === "Escape") setLinking(false);
          }}
          placeholder={t("linkPlaceholder")}
          className="h-8 w-56 rounded-md bg-transparent px-2 text-sm outline-none"
          aria-label={t("link")}
        />
        <button type="button" className={btn(false)} onClick={apply} aria-label={t("applyLink")}>
          <Check className="size-4" />
        </button>
        <button type="button" className={btn(false)} onClick={() => setLinking(false)} aria-label={t("cancel")}>
          <X className="size-4" />
        </button>
      </div>
    );
  }

  if (!formatting) {
    return (
      <div className="flex items-center rounded-xl border bg-popover p-1 shadow-lg">
        <button type="button" className={commentBtn} onClick={onComment}>
          <MessageSquarePlus className="size-4" aria-hidden /> {t("comment")}
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-0.5 rounded-xl border bg-popover p-1 shadow-lg" role="toolbar" aria-label={t("formatting")}>
      <button type="button" className={cn(btn(editor.isActive("heading", { level: 1 })), "hidden sm:grid")} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} aria-label={t("slash.h1")}>
        <Heading1 className="size-4" />
      </button>
      <button type="button" className={cn(btn(editor.isActive("heading", { level: 2 })), "hidden sm:grid")} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} aria-label={t("slash.h2")}>
        <Heading2 className="size-4" />
      </button>
      <span className="mx-0.5 hidden h-5 w-px bg-border sm:block" aria-hidden />
      <button type="button" className={btn(editor.isActive("bold"))} onClick={() => editor.chain().focus().toggleBold().run()} aria-label={t("bold")}>
        <Bold className="size-4" />
      </button>
      <button type="button" className={btn(editor.isActive("italic"))} onClick={() => editor.chain().focus().toggleItalic().run()} aria-label={t("italic")}>
        <Italic className="size-4" />
      </button>
      <button type="button" className={btn(editor.isActive("underline"))} onClick={() => editor.chain().focus().toggleUnderline().run()} aria-label={t("underline")}>
        <UnderlineIcon className="size-4" />
      </button>
      <button type="button" className={cn(btn(editor.isActive("strike")), "hidden sm:grid")} onClick={() => editor.chain().focus().toggleStrike().run()} aria-label={t("strike")}>
        <Strikethrough className="size-4" />
      </button>
      <button type="button" className={cn(btn(editor.isActive("code")), "hidden sm:grid")} onClick={() => editor.chain().focus().toggleCode().run()} aria-label={t("code")}>
        <Code className="size-4" />
      </button>
      <button type="button" className={btn(editor.isActive("highlight"))} onClick={() => editor.chain().focus().toggleHighlight().run()} aria-label={t("highlight")}>
        <Highlighter className="size-4" />
      </button>
      <button
        type="button"
        className={btn(editor.isActive("link"))}
        onClick={() => {
          setHref((editor.getAttributes("link").href as string | undefined) ?? "");
          setLinking(true);
        }}
        aria-label={t("link")}
      >
        <Link2 className="size-4" />
      </button>
      {canComment && (
        <>
          <span className="mx-0.5 h-5 w-px bg-border" aria-hidden />
          <button type="button" className={commentBtn} onClick={onComment}>
            <MessageSquarePlus className="size-4" aria-hidden /> {t("comment")}
          </button>
        </>
      )}
    </div>
  );
}
