import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { getPageTrail } from "@/lib/content/pages";
import type { Locale } from "@/lib/content/types";

/**
 * Breadcrumbs for a sub-page (2026-11-20): Home › its parent pages › this page.
 * Top-level pages show none — the menu already places them. Nor do older pages
 * whose address was written by hand ("research-and-action/toolkits") with no
 * page at each level: a trail with a gap would mislead more than it helps.
 */
export async function PageBreadcrumbs({ slug, locale }: { slug: string; locale: string }) {
  if (!slug.includes("/")) return null;
  const { ancestors, title } = await getPageTrail(slug, locale as Locale);
  const levelsAbove = slug.split("/").filter(Boolean).length - 1;
  if (!title || ancestors.length !== levelsAbove) return null;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-2 @content-sm/page:px-6 @content-lg/page:px-8">
      <PageBreadcrumb items={[...ancestors.map((a) => ({ href: `/${a.slug}`, label: a.title })), { label: title }]} />
    </div>
  );
}
