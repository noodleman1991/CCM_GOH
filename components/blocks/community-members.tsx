import { RegionMembersBlock } from "@/components/blocks/community/region-members-block";

/**
 * The community's members (CMS project 3): the members graph for the page's
 * community, under the section's own heading (or the standard translated one). Nothing outside a community page.
 */
export default async function CommunityMembers({
  communitySlug,
  locale,
  title = null,
}: {
  communitySlug?: string;
  locale: string;
  title?: string | null;
}) {
  if (!communitySlug) return null;
  return <RegionMembersBlock slug={communitySlug} locale={locale} title={title} />;
}
