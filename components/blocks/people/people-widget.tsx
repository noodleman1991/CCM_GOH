"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { REGION_CODES, REGION_I18N_KEY, isRegionCode, type RegionCode } from "@/lib/maps/region-codes";
import { Card } from "@/components/ui/card";
import { PersonAvatar } from "@/components/people/person-avatar";
import { Link } from "@/i18n/navigation";
import { FilterChip } from "@/components/ui/filter-chip";
import { FilterRow, FilterRowGroup } from "@/components/atlas/atlas-filters";
import { cn } from "@/lib/utils";
import SectionContainer from "@/components/ui/section-container";
import { jsonFetcher } from "@/lib/swr";

type Person = {
  id: string;
  name: string | null;
  username: string | null;
  image: string | null;
  headline: string | null;
  role: string;
  lookingFor: string[];
};

/**
 * People widget (WIREFRAMES §4.1) — a live cut of public members in a region,
 * with their role + what they're seeking. Region chips let the visitor switch;
 * defaults to the first region (a logged-in viewer's own region can be passed in).
 */
export default function PeopleWidget(props: {
  title?: string;
  description?: string;
  limit?: number;
  region?: RegionCode;
  locale?: string;
}) {
  const t = useTranslations("home");
  const tRegions = useTranslations("navigation.regions");
  const tDiscovery = useTranslations("discovery");
  // One-way init from ?region= (set by the atlas block above on the same
  // page): the widget STARTS on the map's region but its chips only change
  // local state — it never writes the URL param back, so it can't scroll-jump
  // or fight the map's own region selection.
  const searchParams = useSearchParams();
  const urlRegion = searchParams.get("region");
  const [region, setRegion] = useState<RegionCode>(
    props.region || (urlRegion && isRegionCode(urlRegion) ? urlRegion : REGION_CODES[0])
  );

  const { data, isLoading } = useSWR<{ people: Person[] }>(
    `/api/home/people?region=${region}&limit=${props.limit || 6}`,
    jsonFetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );
  const people = data?.people ?? [];

  return (
    <SectionContainer>
    <section className="space-y-4">
      <div>
        <h2 className="font-heading text-2xl font-bold text-ccm-midnight">
          {props.title || t("peopleTitle")}
        </h2>
        {props.description && <p className="mt-1 text-muted-foreground">{props.description}</p>}
      </div>

      {/* Region switcher — same labelled-row grammar as the atlas filters. */}
      <FilterRowGroup>
        <FilterRow label={tDiscovery("facet.region")}>
          {REGION_CODES.map((code) => (
            <FilterChip
              key={code}
              label={tRegions(REGION_I18N_KEY[code])}
              active={region === code}
              onClick={() => setRegion(code)}
            />
          ))}
        </FilterRow>
      </FilterRowGroup>

      {isLoading ? (
        <div className="grid gap-3 @content-sm/page:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      ) : people.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("peopleEmpty")}</p>
      ) : (
        <div className="grid gap-3 @content-sm/page:grid-cols-2">
          {people.map((p) => (
            <Card key={p.id} className="relative flex items-start gap-3 p-3 transition-colors hover:border-ccm-sea/40">
              <PersonAvatar name={p.name || p.username || t("aMember")} image={p.image} decorative />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ccm-midnight">
                  {p.username ? (
                    <Link href={`/profiles/${p.username}`} className="after:absolute after:inset-0 after:content-['']">
                      <bdi>{p.name || p.username}</bdi>
                    </Link>
                  ) : (
                    <bdi>{p.name || t("aMember")}</bdi>
                  )}
                </p>
                {p.headline && <p className="truncate text-xs text-muted-foreground"><bdi>{p.headline}</bdi></p>}
                {p.lookingFor.length > 0 && (
                  <p className={cn("mt-1 truncate text-xs text-ccm-sea")}>
                    {t("seeking")}: {p.lookingFor.join(", ")}
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
    </SectionContainer>
  );
}
