import "server-only";
import { activeBackend } from "@/lib/content/internal/backend";
import { safe } from "@/lib/content/internal/safe";
import { pageTrail, type PageCrumb } from "@/lib/content/internal/payload/page-ancestors";
import type { Locale } from "@/lib/content/types";

export type { PageCrumb };

/** A sub-page's breadcrumb trail: the pages above it and its own title (2026-11-20). */
export async function getPageTrail(slug: string, locale: Locale): Promise<{ ancestors: PageCrumb[]; title: string | null }> {
  const none = { ancestors: [], title: null };
  if (activeBackend() !== "payload" || !slug.includes("/")) return none;
  return safe("page trail", none, () => pageTrail(slug, locale));
}
