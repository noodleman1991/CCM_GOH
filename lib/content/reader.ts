import "server-only";
import { activeBackend } from "@/lib/content/internal/backend";
import { safe } from "@/lib/content/internal/safe";
import { readerDocument, readerDocumentSlugs, type ReaderDocumentView } from "@/lib/content/internal/payload/reader";
import type { Locale } from "@/lib/content/types";

export type { ReaderDocumentView };

const onPayload = (): boolean => activeBackend("system") === "payload";

/** A reader document by its address (2026-11-20). The Global Agenda has none. */
export async function getReaderDocument(slug: string, locale: Locale): Promise<ReaderDocumentView | null> {
  if (!onPayload()) return null;
  return safe("reader document", null, () => readerDocument(slug, locale));
}

/** Every published reader document's address. */
export async function getReaderDocumentSlugs(): Promise<string[]> {
  if (!onPayload()) return [];
  return safe("reader document slugs", [] as string[], () => readerDocumentSlugs());
}
