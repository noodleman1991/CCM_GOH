import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import SectionContainer from "@/components/ui/section-container";
import { Badge } from "@/components/ui/badge";
import { heading } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";
import { getRegionMembers } from "@/lib/community/region-data";
import { PersonAvatar } from "@/components/people/person-avatar";

/**
 * Shows the people who are members of a regional community — the "see the
 * region's people" layer of the community graph. Server component; fetches via
 * G1 (privacy-filtered) and renders nothing if there are no public members.
 */
export async function RegionMembersBlock({
  slug,
  locale,
  title = null,
}: {
  slug: string;
  locale: string;
  /** The section's own heading from the CMS; empty → the standard "Community members". */
  title?: string | null;
}) {
  const members = await getRegionMembers(slug);
  if (members.length === 0) return null;

  const t = await getTranslations("regional");

  return (
    <SectionContainer>
      {/* SectionContainer already sets the width and side gutters — a second
          set here indented this section from the headings around it. */}
      <div>
        <div className="mb-6 @content-md/page:mb-8 text-center">
          <h2 className={cn("font-bold font-heading text-ccm-midnight text-balance", heading("md"))}>
            {title?.trim() || t("communityMembers")}
          </h2>
        </div>
        <ul className="grid grid-cols-2 gap-6 @content-sm/page:grid-cols-3 @content-xl/page:grid-cols-4">
          {members.slice(0, 12).map((m) => (
            <li key={m.id}>
              <Link
                href={`/profiles/${m.username}`}
                className="group flex flex-col items-center text-center"
              >
                <PersonAvatar
                  name={m.displayName}
                  image={m.image}
                  decorative
                  className="mb-3 size-20 text-lg shadow-sm ring-2 ring-background transition group-hover:ring-ccm-sea"
                />
                <span className="line-clamp-2 text-sm font-semibold text-ccm-midnight">
                  <bdi>{m.displayName}</bdi>
                </span>
                {m.contributionCount > 0 && (
                  <Badge variant="secondary" className="mt-1 text-[11px] font-normal">
                    {t("contributionCount", { count: m.contributionCount })}
                  </Badge>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SectionContainer>
  );
}
