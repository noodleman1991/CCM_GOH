'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter } from '@/i18n/navigation'
import { COLOR } from '@/lib/ccm-colors'
import { itemHref } from '@/lib/maps/item-href'
import { facetForContentType, layerColorKeyForFacet } from '@/lib/maps/region-facets'
import type { PinCluster, PinItem } from '@/lib/maps/cluster-pins'

/** The pin's items, most common type first, so a mixed pin reads in runs. */
export function orderedPinItems(cluster: Pick<PinCluster, 'items' | 'typeCounts'>): PinItem[] {
  const rank = (i: PinItem) => cluster.typeCounts[i.type] ?? 0
  const types = [...new Set(cluster.items.map((i) => i.type))]
  return [...cluster.items].sort((a, b) => rank(b) - rank(a) || types.indexOf(a.type) - types.indexOf(b.type))
}

/**
 * What a map pin holds, one card at a time (user 2026-11-30): swipe it, or use
 * the arrows. A native scroll-snap track, so touch, trackpad and right-to-left
 * all work without a library. Give it a `key` per pin so it starts at the
 * first card.
 */
export function PinPopoverCards({ cluster, onClose }: { cluster: PinCluster; onClose: () => void }) {
  const t = useTranslations('map')
  const tCommon = useTranslations('common')
  const rtl = useLocale() === 'ar'
  const router = useRouter()
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const items = orderedPinItems(cluster)
  const many = items.length > 1

  const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      if (el.clientWidth > 0) setIndex(Math.round(Math.abs(el.scrollLeft) / el.clientWidth))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const step = (by: 1 | -1) => {
    const el = track.current
    // Scroll offsets run negative in right-to-left.
    el?.scrollTo({ left: (index + by) * el.clientWidth * (rtl ? -1 : 1), behavior: reduced() ? 'auto' : 'smooth' })
  }

  // Jumps to the item's cards under the map (user 2026-08-05); with none
  // shown there (no region chosen yet), opens the item itself.
  const open = (item: PinItem) => {
    onClose()
    const target = document.getElementById(`atlas-cards-${item.type}`)
    if (target) target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
    else router.push(itemHref(item.type, item.slug))
  }

  const arrow =
    'inline-flex size-9 items-center justify-center rounded-full text-ccm-midnight transition-colors hover:bg-muted disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

  return (
    <div>
      <ul
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => {
          const def = facetForContentType(item.type)
          return (
            <li key={`${item.type}:${item.id}`} className="w-full shrink-0 snap-start p-0.5" inert={i !== index}>
              <button
                type="button"
                onClick={() => open(item)}
                className="flex h-full min-h-24 w-full flex-col gap-1.5 rounded-lg border bg-background p-3 text-start transition-colors hover:border-[var(--color-ccm-sea)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex items-center gap-1.5 text-xs font-semibold text-ccm-midnight">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: COLOR.layer[layerColorKeyForFacet(def?.id ?? 'caseStudyCount')] }}
                  />
                  {t(def?.labelKey ?? 'facetCaseStudies')}
                </span>
                <span className="line-clamp-4 text-sm leading-snug text-[var(--color-ccm-sea)]">
                  <bdi>{item.title}</bdi>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {many && (
        <div className="mt-1 flex items-center justify-between">
          <button type="button" className={arrow} onClick={() => step(-1)} disabled={index === 0} aria-label={tCommon('scrollBack')}>
            <ChevronLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
          <span className="text-xs tabular-nums text-muted-foreground" dir="ltr" aria-live="polite">
            {index + 1} / {items.length}
          </span>
          <button type="button" className={arrow} onClick={() => step(1)} disabled={index >= items.length - 1} aria-label={tCommon('scrollForward')}>
            <ChevronRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
