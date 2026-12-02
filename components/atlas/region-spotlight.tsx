'use client'

import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'

import { RegionContentCards } from '@/components/atlas/region-content-cards'
import { RegionMembersStrip } from '@/components/atlas/region-members-strip'
import { RegionArtwork } from '@/components/regions/region-artwork'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { facetShares } from '@/lib/maps/facet-shares'
import { REGION_TO_RC_SLUG, type RegionCode } from '@/lib/maps/region-codes'
import type { FacetId } from '@/lib/maps/region-facets'
import { CCM, COLOR } from '@/lib/ccm-colors'

/** Facet → the atlas layer swatch (same colours as pins, legend, popover). */
const FACET_TO_LAYER_KEY: Partial<Record<FacetId, keyof typeof COLOR.layer>> = {
  caseStudyCount: 'cases',
  livedExpCount: 'lived',
  newsCount: 'projects',
  researchOutputCount: 'projects',
  eventCount: 'events',
  memberCount: 'people',
}

function facetColor(id: FacetId): string {
  return COLOR.layer[FACET_TO_LAYER_KEY[id] ?? 'projects']
}

/**
 * Regional spotlight (mock v6 §3, Slice 4): what selecting a region opens.
 * Artwork banner (the region in gold on its puddle, the same drawing as the
 * map above and the community page), the facet-composition bar, country
 * chips (any mode — no longer locked-embed only), the region's content cards, and a CTA row that includes the
 * community page itself.
 */
export function RegionSpotlight({
  region,
  label,
  total,
  byFacet,
  layers,
  countries,
  showCountries = true,
  facetLabel,
  destinationHref,
  singleFacet,
  singleCardFacet,
  cardFacetsQS,
  tags = "",
  q,
  when,
  facetLabelFor,
  compact = false,
}: {
  region: RegionCode
  label: string
  total: number
  byFacet: Partial<Record<FacetId, number>>
  layers: FacetId[]
  countries?: Array<{ countryCode3: string; count: number; name?: string }>
  /** Show the country-breakdown chip list (spec A4). Default true; a locked
   *  embed threads its `showBreakdown` prop through here to opt out. */
  showCountries?: boolean
  facetLabel: string
  destinationHref?: string | null
  singleFacet: boolean
  singleCardFacet?: FacetId | null
  cardFacetsQS?: string | null
  /** The `&themes=…&communities=…` fragment (lib/maps/tag-filter.ts). */
  tags?: string
  q?: string
  when?: string | null
  facetLabelFor: (id: FacetId) => string
  /** Locked-embed variant (regional community pages): the page's own hero
   *  already carries the region's name + artwork, so the spotlight drops its
   *  banner and the self-referential "Visit the community page" CTA and keeps
   *  only the live facet content — composition bar, countries, cards, and the
   *  atlas deep-link. */
  compact?: boolean
}) {
  const tAtlas = useTranslations('atlas')
  const shares = facetShares(byFacet, layers)
  const communityHref = `/communities/${REGION_TO_RC_SLUG[region]}`

  return (
    <section className="overflow-hidden rounded-2xl border bg-card">
      {compact ? (
        /* Compact header (locked embeds): one slim row — the page hero above
           already owns the region's name+artwork moment. */
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b px-4 pb-3 pt-4 sm:px-5">
          <p className="font-heading text-[10.5px] font-bold uppercase tracking-[0.13em] text-[var(--color-ccm-slate,#8595AC)]">
            {tAtlas('regionalSpotlight')}
          </p>
          <span className="rounded-full bg-[var(--color-ccm-sky)]/25 px-3 py-1 font-heading text-xs font-bold tabular-nums text-ccm-midnight">
            {tAtlas('inThisView', { count: total })}
          </span>
        </div>
      ) : (
      /* Banner: the region's own drawing at the end of the bar, the rest of the
         world running back from it under the words. */
      <div className="relative h-[164px] overflow-hidden sm:h-[190px]" style={{ backgroundColor: CCM.midnight }}>
        <RegionArtwork
          region={region}
          strip
          className="absolute inset-y-0 end-0 h-full w-auto max-w-[50%] overflow-visible sm:end-[4%] sm:max-w-[56%]"
        />
        {/* Scrim on the words' side only, so the gold region stays clean. */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[rgba(11,49,96,0.95)] via-[rgba(11,49,96,0.75)] via-30% to-[rgba(11,49,96,0)] to-60% sm:to-45% rtl:bg-gradient-to-l"
          aria-hidden
        />
        <div className="absolute inset-y-0 start-0 flex max-w-[52%] flex-col items-start justify-end p-4 sm:max-w-[42%] sm:px-5">
          <p className="whitespace-nowrap font-heading text-[10px] font-bold uppercase tracking-[0.06em] sm:text-[10.5px] sm:tracking-[0.13em] text-[var(--color-ccm-secondary,#90E0F4)]">
            {tAtlas('regionalSpotlight')}
          </p>
          <h2 className="font-heading text-lg leading-snug font-bold text-balance text-white sm:text-2xl">{label}</h2>
          <span className="mt-2 rounded-full bg-white/95 px-3 py-1 font-heading text-xs font-bold tabular-nums text-ccm-midnight">
            {tAtlas('inThisView', { count: total })}
          </span>
        </div>
      </div>
      )}

      {/* Mobile-first ordering: on phones the CONTENT (cards, members) leads
          and the meta (composition bar, countries) follows — the cards were
          buried ~1200px deep under map+meta (user report 2026-08-04). Desktop
          (lg+) keeps meta-first DOM order via order-0 defaults. */}
      <div className="flex flex-col gap-4 p-4 sm:p-5">
        {/* Composition bar: each active layer's share in its exact layer
            colour — the same swatches as the pins and legend. */}
        {shares.length > 0 && (
          <div className="space-y-2 max-lg:order-3">
            <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full" role="img"
              aria-label={shares.map((s) => `${facetLabelFor(s.id)}: ${s.count}`).join(', ')}>
              {shares.map((s) => (
                <span
                  key={s.id}
                  className="block h-full rounded-[2px]"
                  style={{ width: `${(s.share * 100).toFixed(2)}%`, backgroundColor: facetColor(s.id) }}
                />
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {shares.map((s) => (
                <li key={s.id} className="inline-flex items-center gap-1.5 text-xs font-semibold text-ccm-midnight">
                  <span aria-hidden className="size-2 rounded-full" style={{ backgroundColor: facetColor(s.id) }} />
                  {facetLabelFor(s.id)}
                  <span className="tabular-nums text-[var(--color-ccm-sea)]">{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Country chips — available in EVERY mode now (the pins route always
            computes them; only the display used to be locked-embed-gated).
            `showCountries` still lets a locked embed opt out (spec A4). */}
        {showCountries && countries && countries.length > 0 && (
          <div className="space-y-1.5 max-lg:order-4">
            <span className="font-heading text-[10px] font-bold uppercase tracking-[0.11em] text-[var(--color-ccm-slate,#8595AC)]">
              {tAtlas('countryBreakdown')}
            </span>
            <ul className="flex flex-wrap gap-1.5">
              {countries.slice(0, 8).map((c) => (
                <li key={c.countryCode3} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-card px-3 py-1.5 text-sm font-medium">
                  {c.name ?? c.countryCode3}
                  <span aria-hidden className="text-xs tabular-nums text-muted-foreground">{c.count}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* The region's actual content. */}
        <div className="max-lg:order-1">
          {total > 0 ? (
            <>
              {singleFacet && singleCardFacet && (
                <RegionContentCards region={region} facet={singleCardFacet} tags={tags} q={q} when={when} />
              )}
              {!singleFacet && cardFacetsQS && (
                <RegionContentCards region={region} facet={cardFacetsQS} tags={tags} q={q} when={when} />
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{tAtlas('empty', { layer: facetLabel })}</p>
          )}
        </div>

        {/* Members are content too — profile cards, same group grammar as the
            typed card strips (user correction 2026-08-04). */}
        {layers.includes('memberCount') && (
          <div className="max-lg:order-2">
            <RegionMembersStrip
              region={region}
              label={facetLabelFor('memberCount')}
              viewAllLabel={tAtlas('viewAllType', { label: facetLabelFor('memberCount') })}
            />
          </div>
        )}

        {/* CTA row: explore the listing (when a single facet gives one clear
            destination) + the community page itself. The old per-layer pill
            list is GONE — each content type's listing link now lives in its
            group subtitle above the cards (user revision 2026-08-04), so the
            row renders only when it actually has a button. */}
        {((singleFacet && destinationHref && total > 0) || !compact) && (
          <div className="flex flex-wrap items-center gap-2 pt-1 max-lg:order-5">
            {singleFacet && destinationHref && total > 0 && (
              <Button asChild size="sm">
                <Link href={destinationHref}>
                  {tAtlas('explore', { region: label })}
                  <ArrowRight className="size-4 rtl:-scale-x-100" />
                </Link>
              </Button>
            )}
            {/* On the community page itself (compact) this link would point at
                the page you're already on — dropped there. */}
            {!compact && (
              <Button asChild size="sm" variant="outline">
                <Link href={communityHref}>
                  {tAtlas('visitCommunity')}
                  <ArrowRight className="size-4 rtl:-scale-x-100" />
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
