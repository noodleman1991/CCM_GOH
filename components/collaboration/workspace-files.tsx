"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  CircleAlert,
  CloudUpload,
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileType,
  FileVideo,
  MessageSquare,
  Presentation,
  RotateCcw,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { confirmFileUpload, deleteFile } from "@/lib/actions/collaboration-files";
import { ACCEPT_ATTR, fileKind, maxFileSize, opensInBrowser, resolveContentType, type FileKind } from "@/lib/file-policy";
import { cn } from "@/lib/utils";
import { WorkspaceEmptyState } from "./workspace-empty-state";
import type { CollaborationRole } from "@/generated/prisma";
import { RelativeTime } from "@/components/ui/relative-time";
import { ConfirmDialog } from "./confirm-dialog";

type FileRow = {
  id: string;
  fileName: string;
  contentType: string;
  size: number;
  createdAt: string;
  uploadedById: string;
  url: string | null;
  isPdf: boolean;
  /** Marks and notes on a PDF. */
  notes?: number;
};

type FileMember = { userId: string; name: string };

type Upload = {
  key: string;
  file: File;
  contentType: string | null;
  progress: number;
  status: "queued" | "uploading" | "done" | "error";
  error?: string;
};

const NO_FILES: FileRow[] = [];
const PARALLEL_UPLOADS = 3;
const MAX_FILES_AT_ONCE = 20;

const ICONS: Record<FileKind, LucideIcon> = {
  pdf: FileType,
  document: FileText,
  spreadsheet: FileSpreadsheet,
  slides: Presentation,
  text: FileText,
  image: FileImage,
  audio: FileAudio,
  video: FileVideo,
};

const fetcher = (url: string) =>
  fetch(url).then((r) => (r.ok ? (r.json() as Promise<{ files: FileRow[] }>) : { files: [] }));

function humanSize(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1_048_576) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1_048_576).toFixed(1)} MB`;
}

/** PUT with upload progress (fetch can't report it). */
function putWithProgress(url: string, file: File, contentType: string, onProgress: (p: number) => void): Promise<boolean> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", contentType);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(e.loaded / e.total);
    };
    xhr.onload = () => resolve(xhr.status >= 200 && xhr.status < 300);
    xhr.onerror = () => resolve(false);
    xhr.onabort = () => resolve(false);
    xhr.send(file);
  });
}

export function WorkspaceFiles({
  collaborationId,
  myRole,
  viewerId = null,
  members = [],
  focusFileId = null,
  onOpenPdf,
}: {
  collaborationId: string;
  myRole: CollaborationRole | null;
  viewerId?: string | null;
  members?: FileMember[];
  /** ?file=… — a notification about this file: highlight it, open a PDF. */
  focusFileId?: string | null;
  onOpenPdf: (file: FileRow) => void;
}) {
  const t = useTranslations("collaboration");
  const tf = useTranslations("workspaceFiles");
  const { data, mutate } = useSWR(`/api/collaborations/${collaborationId}/files`, fetcher, {
    revalidateOnFocus: false,
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [deleting, setDeleting] = useState<FileRow | null>(null);

  const canUpload = myRole === "EDITOR" || myRole === "OWNER";
  const files = data?.files ?? NO_FILES;
  const names = new Map(members.map((m) => [m.userId, m.name]));
  const maxMb = Math.round(maxFileSize() / 1_000_000);
  const busy = uploads.some((u) => u.status === "queued" || u.status === "uploading");

  // Land on the linked file once the list arrives (open it if it's a PDF).
  const openedFocus = useRef<string | null>(null);
  useEffect(() => {
    if (!focusFileId || openedFocus.current === focusFileId) return;
    const f = files.find((x) => x.id === focusFileId);
    if (!f) return;
    openedFocus.current = focusFileId;
    document.getElementById(`file-${f.id}`)?.scrollIntoView({ block: "center" });
    if (f.isPdf && f.url) onOpenPdf(f);
  }, [focusFileId, files, onOpenPdf]);

  // Leaving mid-upload loses the file: ask first.
  useEffect(() => {
    if (!busy) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy]);

  const patch = useCallback((key: string, p: Partial<Upload>) => {
    setUploads((list) => list.map((u) => (u.key === key ? { ...u, ...p } : u)));
  }, []);

  const uploadOne = useCallback(
    async (u: Upload): Promise<boolean> => {
      const fail = (error: string) => {
        patch(u.key, { status: "error", error });
        return false;
      };
      if (!u.contentType) return fail(tf("notAllowed"));
      if (u.file.size > maxFileSize()) return fail(tf("tooBig", { max: maxMb }));
      patch(u.key, { status: "uploading", progress: 0, error: undefined });
      try {
        const presign = await fetch(`/api/collaborations/${collaborationId}/files/presign`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fileName: u.file.name, contentType: u.contentType, size: u.file.size }),
        });
        if (!presign.ok) {
          const e = (await presign.json().catch(() => ({}))) as { error?: string };
          return fail(e.error ?? t("uploadFailed"));
        }
        const { key, url } = (await presign.json()) as { key: string; url: string };
        const put = await putWithProgress(url, u.file, u.contentType, (p) => patch(u.key, { progress: p }));
        if (!put) return fail(t("uploadFailed"));
        const confirmed = await confirmFileUpload({
          collaborationId,
          key,
          fileName: u.file.name,
          contentType: u.contentType,
          size: u.file.size,
        });
        if (!confirmed.ok) return fail(confirmed.error);
        patch(u.key, { status: "done", progress: 1 });
        void mutate();
        return true;
      } catch {
        return fail(t("uploadFailed"));
      }
    },
    [collaborationId, maxMb, mutate, patch, t, tf]
  );

  // A small pool: a few files at a time, the rest wait their turn.
  const runQueue = useCallback(
    async (batch: Upload[]) => {
      let next = 0;
      let added = 0;
      const worker = async () => {
        while (next < batch.length) {
          const u = batch[next++];
          if (await uploadOne(u)) added++;
        }
      };
      await Promise.all(Array.from({ length: Math.min(PARALLEL_UPLOADS, batch.length) }, worker));
      if (added) toast.success(tf("added", { count: added }));
      // Finished rows step aside; failures stay until retried or dismissed.
      setTimeout(() => setUploads((list) => list.filter((x) => x.status !== "done")), 1500);
    },
    [uploadOne, tf]
  );

  const addFiles = (list: FileList | File[] | null | undefined) => {
    const picked = Array.from(list ?? []);
    if (!picked.length) return;
    if (picked.length > MAX_FILES_AT_ONCE) toast.message(tf("tooMany", { max: MAX_FILES_AT_ONCE }));
    const batch: Upload[] = picked.slice(0, MAX_FILES_AT_ONCE).map((file) => ({
      key: `${file.name}:${file.size}:${file.lastModified}:${Math.random().toString(36).slice(2, 8)}`,
      file,
      contentType: resolveContentType(file.name, file.type),
      progress: 0,
      status: "queued",
    }));
    setUploads((prev) => [...prev, ...batch]);
    void runQueue(batch);
    if (inputRef.current) inputRef.current.value = "";
  };

  const retry = (u: Upload) => {
    patch(u.key, { status: "queued", progress: 0, error: undefined });
    void runQueue([{ ...u, status: "queued" }]);
  };

  const remove = async (id: string) => {
    const res = await deleteFile(collaborationId, id);
    if (res.ok) void mutate();
    else toast.error(res.error);
  };

  const fileHref = (f: FileRow) => `/api/collaborations/${collaborationId}/files/${f.id}`;

  return (
    <div
      className="space-y-4"
      onDragOver={
        canUpload
          ? (e) => {
              if (!e.dataTransfer.types.includes("Files")) return;
              e.preventDefault();
              setDragOver(true);
            }
          : undefined
      }
      onDragLeave={
        canUpload
          ? (e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragOver(false);
            }
          : undefined
      }
      onDrop={
        canUpload
          ? (e) => {
              e.preventDefault();
              setDragOver(false);
              addFiles(e.dataTransfer.files);
            }
          : undefined
      }
    >
      {canUpload && (
        <div
          className={cn(
            "rounded-xl border border-dashed px-4 py-5 text-center transition-colors",
            dragOver ? "border-ccm-sea bg-ccm-sky/10" : "border-input"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            accept={ACCEPT_ATTR}
            onChange={(e) => addFiles(e.target.files)}
          />
          <CloudUpload className="mx-auto mb-2 size-6 text-ccm-sea" aria-hidden />
          <p className="mb-2 text-sm text-muted-foreground">{tf("dropHint")}</p>
          <Button variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
            {tf("choose")}
          </Button>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-muted-foreground">{tf("typesHint", { max: maxMb })}</p>
        </div>
      )}

      {uploads.length > 0 && (
        <ul aria-label={tf("uploadsLabel")} className="space-y-2">
          {uploads.map((u) => (
            <li key={u.key} className="rounded-lg border bg-background px-3 py-2">
              <div className="flex items-center gap-2 text-sm">
                {u.status === "error" ? (
                  <CircleAlert className="size-4 shrink-0 text-destructive" aria-hidden />
                ) : (
                  <CloudUpload className="size-4 shrink-0 text-ccm-sea" aria-hidden />
                )}
                <span className="min-w-0 flex-1 truncate">
                  <bdi>{u.file.name}</bdi>
                </span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground" aria-live="polite">
                  {u.status === "queued"
                    ? tf("waiting")
                    : u.status === "uploading"
                      ? `${Math.round(u.progress * 100)}%`
                      : u.status === "done"
                        ? tf("done")
                        : null}
                </span>
                {u.status === "error" && (
                  <>
                    {u.contentType && (
                      <button
                        type="button"
                        onClick={() => retry(u)}
                        className="flex items-center gap-1 rounded-md px-1.5 py-0.5 font-body text-xs font-semibold text-ccm-sea hover:bg-muted"
                      >
                        <RotateCcw className="size-3.5" aria-hidden />
                        {tf("retry")}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setUploads((list) => list.filter((x) => x.key !== u.key))}
                      aria-label={tf("dismiss")}
                      className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted"
                    >
                      <X className="size-3.5" />
                    </button>
                  </>
                )}
              </div>
              {u.status === "error" ? (
                <p className="mt-1 ps-6 text-xs text-destructive">{u.error}</p>
              ) : (
                <div
                  className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-label={u.file.name}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(u.progress * 100)}
                >
                  <div className="h-full rounded-full bg-ccm-sea transition-[width] duration-200" style={{ width: `${Math.max(u.progress * 100, u.status === "uploading" ? 3 : 0)}%` }} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {files.length === 0 ? (
        uploads.length === 0 && (
          <WorkspaceEmptyState icon={FileText} title={t("emptyState.filesTitle")} body={t("emptyState.filesBody")} />
        )
      ) : (
        <ul className="divide-y rounded-xl border">
          {files.map((f) => {
            const kind = fileKind(f.contentType);
            const Icon = kind ? ICONS[kind] : FileText;
            const uploader = names.get(f.uploadedById) ?? tf("formerMember");
            const canDelete = canUpload || (!!viewerId && f.uploadedById === viewerId);
            return (
              <li
                key={f.id}
                id={`file-${f.id}`}
                className={cn("flex items-center gap-3 p-3", focusFileId === f.id && "bg-ccm-sky/10")}
              >
                <Icon className={cn("size-5 shrink-0", kind === "pdf" ? "text-ccm-sea" : "text-muted-foreground")} aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    <bdi>{f.fileName}</bdi>
                  </p>
                  <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
                    <span>{humanSize(f.size)}</span>
                    <span aria-hidden>·</span>
                    <span>
                      {tf("addedBy", { name: uploader })} <RelativeTime date={f.createdAt} />
                    </span>
                    {f.isPdf && !!f.notes && (
                      <>
                        <span aria-hidden>·</span>
                        <span className="inline-flex items-center gap-1 text-ccm-sea">
                          <MessageSquare className="size-3" aria-hidden />
                          {tf("notes", { count: f.notes })}
                        </span>
                      </>
                    )}
                  </p>
                </div>
                {!f.url ? (
                  <span className="text-xs text-muted-foreground">{t("fileUnavailable")}</span>
                ) : f.isPdf ? (
                  <Button size="sm" variant="ghost" onClick={() => onOpenPdf(f)}>
                    {t("openPdf")}
                  </Button>
                ) : (
                  <Button size="sm" variant="ghost" asChild>
                    <a href={fileHref(f)} target="_blank" rel="noopener noreferrer">
                      {opensInBrowser(f.contentType) ? t("openPdf") : t("download")}
                    </a>
                  </Button>
                )}
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => setDeleting(f)}
                    className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"
                    aria-label={`${t("delete")}: ${f.fileName}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(o) => !o && setDeleting(null)}
        title={t("deleteFileTitle", { name: deleting?.fileName ?? "" })}
        body={t("deleteFileBody")}
        confirmLabel={t("delete")}
        onConfirm={async () => {
          if (deleting) await remove(deleting.id);
        }}
      />
    </div>
  );
}
