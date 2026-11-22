import { getTranslations } from "next-intl/server";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeaderIllustration } from "@/components/ui/header-illustration";
import { PeopleSearch } from "@/components/collaborate/people-search";
import type { HubIllustration } from "@/lib/content/illustrations";
import { cn } from "@/lib/utils";

/** Section anchors on the Collaborate page. */
export const COLLAB_SECTIONS = {
  people: "people",
  make: "make-something",
  projects: "projects",
  events: "events",
} as const;

/**
 * Top of Collaborate: what the space is for, a search that finds people,
 * and (for those who can) one way to start a workspace. The sections below
 * do the rest, on one page.
 */
export async function CollabHero({
  canCreate,
  showSearch,
  illustration,
}: {
  canCreate: boolean;
  /** People search is offered while the People page is. */
  showSearch: boolean;
  illustration?: HubIllustration;
}) {
  const t = await getTranslations("collabSpace");

  return (
    <section aria-labelledby="collab-hero-title" className="mb-10 space-y-5">
      <div className={cn("relative", illustration && "pe-24 sm:pe-36 lg:pe-48")}>
        <h1 id="collab-hero-title" className="font-heading text-3xl font-bold text-balance text-ccm-midnight md:text-4xl">
          {t("heroTitle")}
        </h1>
        <p className="mt-2 max-w-2xl text-pretty text-muted-foreground md:text-lg">{t("heroLede")}</p>
        <HeaderIllustration image={illustration} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {showSearch && <PeopleSearch />}
        {canCreate && (
          <Button asChild className="min-h-[44px] shrink-0 gap-2 font-body">
            <a href={`#${COLLAB_SECTIONS.make}`}>
              <Plus className="size-4" aria-hidden />
              {t("startWorkspace")}
            </a>
          </Button>
        )}
      </div>
    </section>
  );
}
