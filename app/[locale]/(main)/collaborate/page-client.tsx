'use client'

/**
 * CollaboratePageClient - Client Component
 * Handles search, filters, and interactive state for the collaborate page
 * Full i18n and RTL support
 */

import { useState, useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter, Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { buildCollaborateParams } from '@/lib/collaborate-filters'
import { CommunityFilters, type CommunityFiltersState } from '@/components/collaborate/community-filters'
import { PeopleDirectoryView } from '@/components/collaborate/people-directory'
import { cn } from '@/lib/utils'
import { heading } from '@/lib/design-tokens'
import { PageContainer } from '@/components/ui/page-container'
import { SearchInput } from '@/components/ui/search-input'
import { FolderKanban } from 'lucide-react'
import { useCollaboration } from '@/hooks/use-collaboration'
import type { SupportedLocale } from '@/types/prisma'
import type { PeopleDirectory } from '@/lib/collaborate/people-directory'
import type { RequestStatus } from '@/generated/prisma'

interface CollaboratePageClientProps {
  /** Everyone once, ranked for the viewer (lib/collaborate/people-directory.ts). */
  directory: PeopleDirectory
  /** CMS focus-topic value → label, for the "In common" lines. */
  focusTopicLabels?: Record<string, string>
  communities: Array<{
    id: string
    name: string
    regionalName: string | null
  }>
  /** Viewer's contact-request status by member id (server-read); threaded to
   *  each card so "Requested"/"Connected" survives a reload. */
  contactStatuses?: Record<string, RequestStatus>
  locale: SupportedLocale
  initialSearch?: string
  /**
   * Decoded filter state from the URL (see lib/collaborate-filters.ts):
   * null = param absent = all selected; [] = explicitly none selected.
   */
  initialFilters?: {
    workTypes: string[] | null
    expertiseAreas: string[] | null
    communities: string[] | null
    /** Only people open to collaborating (`?open=1`). */
    open?: boolean
  }
  /** Rendered inside the Collaborate tabs shell — the parent owns the page
   *  container and header, so skip both here. */
  embedded?: boolean
}

/** The filters live on the People tab, so every filter change stays on it (it fell back to Projects). */
function collaborateHref(params: URLSearchParams): string {
  params.set('tab', 'people')
  return `/collaborate?${params.toString()}`
}

export function CollaboratePageClient({
  directory,
  focusTopicLabels = {},
  communities,
  contactStatuses,
  locale,
  initialSearch,
  initialFilters,
  embedded
}: CollaboratePageClientProps) {
  const t = useTranslations('collaborate')
  const tCommon = useTranslations('common')
  const access = useCollaboration()
  const router = useRouter()
  const isRTL = locale === 'ar'

  const [searchInput, setSearchInput] = useState(initialSearch || '')

  // Inclusion model: filter state holds ONLY what the user actively selected.
  // Empty arrays mean "no filter" (show everyone), not "show no one".
  const filtersFromProps = useMemo<CommunityFiltersState>(() => ({
    communities: initialFilters?.communities ?? [],
    workTypes: initialFilters?.workTypes ?? [],
    expertiseAreas: initialFilters?.expertiseAreas ?? [],
    open: initialFilters?.open ?? false
  }), [initialFilters])

  const [filters, setFilters] = useState<CommunityFiltersState>(filtersFromProps)

  // Re-sync local state when the URL-derived props change (e.g. back/forward
  // navigation), adjusting state during render instead of in an effect.
  // Serialize-compare to avoid render loops after router.push.
  const [prevFiltersFromProps, setPrevFiltersFromProps] = useState(filtersFromProps)
  if (prevFiltersFromProps !== filtersFromProps) {
    setPrevFiltersFromProps(filtersFromProps)
    if (JSON.stringify(filters) !== JSON.stringify(filtersFromProps)) {
      setFilters(filtersFromProps)
    }
  }

  const [prevInitialSearch, setPrevInitialSearch] = useState(initialSearch)
  if (prevInitialSearch !== initialSearch) {
    setPrevInitialSearch(initialSearch)
    setSearchInput(initialSearch || '')
  }

  const searchQuery = initialSearch || ''

  // Handle search submission - updates URL to trigger server re-render
  const handleSearch = (query: string) => {
    const params = buildCollaborateParams(query, filters)
    // Navigate with new params - will trigger server component re-render
    router.push(collaborateHref(params))
  }

  // Handle filter changes - updates URL to trigger server re-render
  const handleFilterChange = (newFilters: CommunityFiltersState) => {
    setFilters(newFilters)

    const params = buildCollaborateParams(searchQuery, newFilters)
    // Navigate with new params - will trigger server component re-render
    router.push(collaborateHref(params))
  }

  // Inclusion model: a filter is "active" when the user has selected something
  // (or searched). Empty = no filter.
  const hasActiveFilters = Boolean(
    searchQuery ||
    filters.communities.length ||
    filters.workTypes.length ||
    filters.expertiseAreas.length ||
    filters.open
  )

  const handleClearFilters = () => {
    setSearchInput('')
    setFilters({ communities: [], workTypes: [], expertiseAreas: [], open: false })
    // Navigate to clean URL (no params) — server re-renders with everyone.
    router.push(collaborateHref(new URLSearchParams()))
  }

  const Wrapper = embedded ? "div" : PageContainer
  return (
    <Wrapper>
      {!embedded && (
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className={cn("font-bold font-heading text-ccm-midnight mb-2 text-balance", heading('lg'))}>{t('pageTitle')}</h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl">{t('pageDescription')}</p>
        </div>
        {/* Workspaces: only for the audience opened in Settings → Collaboration. */}
        {access.workspaces.see && (
          <Button asChild variant="outline" className="flex-shrink-0">
            <Link href="/collaborations" className="flex items-center gap-2">
              <FolderKanban className="size-4" />
              <span>{t('startCollaboration')}</span>
            </Link>
          </Button>
        )}
      </div>
      )}

      {/* Search + horizontal filters, full width */}
      <div className="mb-8 space-y-4">
        {/* Search — the shared pill used across content pages. */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSearch(searchInput)
          }}
        >
          <SearchInput
            containerClassName="w-full"
            placeholder={t('searchPlaceholder')}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            dir={isRTL ? 'rtl' : 'ltr'}
            onClear={searchInput ? () => { setSearchInput(''); handleSearch('') } : undefined}
            clearLabel={tCommon('clear')}
          />
        </form>

        {/* Horizontal filter bar, directly under the search */}
        <CommunityFilters
          filters={filters}
          onChangeAction={handleFilterChange}
          communities={communities}
          isRTL={isRTL}
          openCount={access.people ? directory.openCount : undefined}
        />
      </div>

      {/* Keyed on the query so a new search or filter starts a fresh list. */}
      <PeopleDirectoryView
        key={JSON.stringify([searchQuery, filtersFromProps])}
        directory={directory}
        query={{ search: searchQuery || undefined, ...filtersFromProps, open: filtersFromProps.open ?? false }}
        communities={communities}
        focusTopicLabels={focusTopicLabels}
        contactStatuses={contactStatuses}
        filtered={hasActiveFilters}
        onClear={handleClearFilters}
      />
    </Wrapper>
  )
}
