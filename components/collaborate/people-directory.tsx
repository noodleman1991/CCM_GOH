"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { Compass, Loader2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { CollaborateUserCard } from "@/components/collaborate/collaborate-user-card";
import { OpenToCollaborateCard } from "@/components/collaborate/open-to-collaborate-card";
import { useCollaboration } from "@/hooks/use-collaboration";
import { loadMorePeople } from "@/lib/actions/collaborate-people";
import { EXPERTISE_KEY, REGION_KEY, WORK_TYPE_KEY, keyFor } from "@/lib/collaborate/labels";
import { PEOPLE_PAGE } from "@/lib/collaborate/match";
import type { DirectoryQuery, PeopleDirectory, DirectoryPerson } from "@/lib/collaborate/people-directory";
import type { RequestStatus } from "@/generated/prisma";
import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

export const PEOPLE_GRID = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";
const GRID = PEOPLE_GRID;

/** "In common" labels for a card: shared themes, fields, kinds of work and
 *  regions, in the viewer's language, at most three. */
export function useInCommon(
  communities: Array<{ id: string; name: string; regionalName: string | null }>,
  focusTopicLabels: Record<string, string>
) {
  const tNav = useTranslations("navigation");
  const tWork = useTranslations("profile.work.types");
  const tExpertise = useTranslations("profile.work.expertise");
  const regionLabel = (id: string) => {
    const c = communities.find((x) => x.id === id);
    if (!c) return null;
    return c.regionalName && REGION_KEY[c.regionalName] ? tNav(`regions.${REGION_KEY[c.regionalName]}`) : c.name;
  };
  return (p: DirectoryPerson): string[] =>
    [
      ...p.common.focusTopics.map((v) => focusTopicLabels[v]),
      ...p.common.expertiseAreas.map((v) => tExpertise(keyFor(EXPERTISE_KEY, v))),
      ...p.common.workTypes.map((v) => tWork(keyFor(WORK_TYPE_KEY, v))),
      ...p.common.regionIds.map(regionLabel),
    ]
      .filter((x): x is string => Boolean(x))
      .slice(0, 3);
}

/** The prompt shown when the viewer hasn't said what they work on yet. */
export function AddFocusPrompt() {
  const t = useTranslations("collaborate");
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-dashed p-4 sm:flex-row sm:items-center">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ccm-sky/20 text-ccm-sea">
        <Compass className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-heading font-semibold text-ccm-midnight">{t("people.addFocusTitle")}</p>
        <p className="text-sm text-muted-foreground">{t("people.addFocusBody")}</p>
      </div>
      <Button asChild variant="outline" className="min-h-[44px] shrink-0">
        <Link href="/dashboard/profile/edit">{t("people.addFocusCta")}</Link>
      </Button>
    </div>
  );
}

/**
 * Collaborate → People: the closest matches first ("People who share your
 * focus"), then everyone else once, a page at a time. Each card says what
 * the member has in common with the viewer.
 */
export function PeopleDirectoryView({
  directory,
  query,
  communities,
  focusTopicLabels,
  contactStatuses: initialStatuses = {},
  filtered,
  onClear,
}: {
  directory: PeopleDirectory;
  query: DirectoryQuery;
  communities: Array<{ id: string; name: string; regionalName: string | null }>;
  /** CMS focus-topic value → label, in the viewer's language. */
  focusTopicLabels: Record<string, string>;
  contactStatuses?: Record<string, RequestStatus>;
  /** A search or filter is narrowing the list. */
  filtered: boolean;
  onClear: () => void;
}) {
  const t = useTranslations("collaborate");
  const locale = useLocale() as Locale;
  const access = useCollaboration();
  const [people, setPeople] = useState<DirectoryPerson[]>(directory.people);
  const [statuses, setStatuses] = useState(initialStatuses);
  const [pending, startLoading] = useTransition();
  const inCommon = useInCommon(communities, focusTopicLabels);

  const more = () =>
    startLoading(async () => {
      const res = await loadMorePeople({ ...query, locale, offset: people.length });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      const seen = new Set(people.map((p) => p.id));
      setPeople((list) => [...list, ...res.people.filter((p) => !seen.has(p.id))]);
      setStatuses((s) => ({ ...s, ...res.contactStatuses }));
    });

  const cards = (list: DirectoryPerson[]) => (
    <ul className={GRID}>
      {list.map((p) => (
        <li key={p.id}>
          <CollaborateUserCard user={p} contactStatus={statuses[p.id] ?? null} inCommon={inCommon(p)} />
        </li>
      ))}
    </ul>
  );

  const { suggested, total, viewerHasFocus, viewerOpen } = directory;
  const remaining = total - people.length;

  if (suggested.length === 0 && total === 0) {
    return (
      <div className="py-12 text-center">
        <p className="mb-2 text-lg font-medium">{t("noResults")}</p>
        <p className="mb-4 text-muted-foreground">{t("noResultsDescription")}</p>
        {filtered && <Button onClick={onClear}>{t("filters.clearFilters")}</Button>}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {suggested.length > 0 && (
        <section aria-labelledby="people-suggested" className="space-y-3">
          <div>
            <h2 id="people-suggested" className="font-heading text-xl font-bold text-ccm-midnight">
              {t("people.suggestedTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">{t("people.suggestedLede")}</p>
          </div>
          {cards(suggested)}
        </section>
      )}

      {!filtered && !viewerHasFocus && <AddFocusPrompt />}

      {!filtered && access.people && !viewerOpen && <OpenToCollaborateCard initiallyOpen={false} />}

      {total > 0 && (
        <section aria-labelledby="people-everyone" className="space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="people-everyone" className="font-heading text-xl font-bold text-ccm-midnight">
              {filtered ? t("people.results") : suggested.length > 0 ? t("people.everyoneElse") : t("people.everyone")}
            </h2>
            <span className="text-sm text-muted-foreground">{t("people.count", { count: total })}</span>
          </div>
          {cards(people)}
          {remaining > 0 && (
            <div className="flex justify-center pt-2">
              <Button variant="outline" className="min-h-[44px] font-body" onClick={more} disabled={pending}>
                {pending && <Loader2 className="me-2 size-4 animate-spin" aria-hidden />}
                {t("people.showMore", { count: Math.min(remaining, PEOPLE_PAGE) })}
              </Button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
