import { Metadata } from 'next'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { auth } from '@clerk/nextjs/server'
import { redirect } from '@/i18n/navigation'
import { CollaboratePageClient } from './page-client'
import { CollabTabs } from '@/components/collaborate/collab-tabs'
import { ProjectCard } from '@/components/collaborate/project-card'
import { getMyRecentWorkspaces, getPublicProjects } from '@/lib/collaboration/public-list'
import { getAllApprovedEvents } from '@/lib/content/discovery'
import { isUpcoming } from '@/lib/events/listing'
import { EventCard } from '@/components/events/event-card'
import { CollabHero, COLLAB_TABS_ID, STARTERS_ID } from '@/components/collaborate/collab-hero'
import { MyWorkspaces } from '@/components/collaborate/my-workspaces'
import { StarterIdeas } from '@/components/collaborate/starter-ideas'
import { HashScroll } from '@/components/collaborate/hash-scroll'
import { WorkspaceEmptyState } from '@/components/collaboration/workspace-empty-state'
import { getHubIllustrations } from '@/lib/content/illustrations'
import { PageContainer } from '@/components/ui/page-container'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { CalendarDays, FolderKanban, Plus } from 'lucide-react'
import { getCollaborationAccessFor } from '@/lib/collaboration/access-server'
import { getActor } from '@/lib/authz'
import { decodeOpenParam, openFirst } from '@/lib/collaborate-filters'
import { withoutContact } from '@/lib/people/without-contact'
import { UserService } from '@/lib/services/user.service'
import { prisma } from '@/lib/prisma'
import { decodeFilterParam } from '@/lib/collaborate-filters'
import { getContactStatuses } from '@/lib/requests/contact-status'
import type { LocalizedUser, SupportedLocale } from '@/types/prisma'

/**
 * Collaborate Page - Server Component
 * Fetches initial data server-side for better performance and SEO
 * Protected route - requires authentication
 */

interface CollaboratePageProps {
  params: Promise<{
    locale: SupportedLocale
  }>
  searchParams: Promise<{
    search?: string
    workTypes?: string
    expertiseAreas?: string
    communities?: string
    open?: string
    tab?: string
  }>
}

export async function generateMetadata({ params }: CollaboratePageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'collaborate' })

  return {
    title: t('pageTitle'),
    description: t('pageDescription')
  }
}

export default async function CollaboratePage({ params, searchParams }: CollaboratePageProps) {
  const { locale } = await params
  const { search, workTypes, expertiseAreas, communities: communitiesParam, open: openParam } = await searchParams

  // Require authentication — redirect to sign-in if not logged in
  let userId: string | null = null
  try {
    const authResult = await auth()
    userId = authResult.userId
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'digest' in error) throw error
    console.error('Collaborate page auth error:', error)
    redirect({ href: "/sign-in?redirect=/collaborate", locale })
  }

  if (!userId) {
    redirect({ href: "/sign-in?redirect=/collaborate", locale })
  }

  // §4.6 collab space: Projects and Events panels (People keeps its own
  // data path below). Both degrade to empty lists on fetch failure.
  const [tCollab, tEvents, projects, events, access, myWorkspaces, { collaborateHeader }] = await Promise.all([
    getTranslations({ locale, namespace: 'collabSpace' }),
    getTranslations({ locale, namespace: 'events' }),
    getPublicProjects().catch(() => []),
    // The next twelve events (they were the twelve oldest, past ones included).
    getAllApprovedEvents()
      .then((all) => all.filter((e) => e.startAt && isUpcoming({ startAt: e.startAt, endAt: e.endAt }, new Date())).slice(0, 12))
      .catch(() => []),
    getActor().then((actor) => getCollaborationAccessFor(actor)),
    getMyRecentWorkspaces().catch(() => []),
    getHubIllustrations().catch(() => ({ collaborateHeader: undefined })),
  ])
  const canCreate = access.workspaces.create

  const eventLabels = {
    community: tEvents('scopeCommunity'),
    project: tEvents('scopeProject'),
    modeOnline: tEvents('modeOnline'),
    modeInPerson: tEvents('modeInPerson'),
    modeHybrid: tEvents('modeHybrid'),
  }

  const projectsPanel = (
    <div className="space-y-12">
      {projects.length === 0 ? (
        <WorkspaceEmptyState
          icon={FolderKanban}
          title={tCollab('projectsEmptyTitle')}
          body={tCollab('projectsEmptyBody')}
          action={
            canCreate ? (
              <Button asChild className="min-h-[44px]">
                <a href={`#${STARTERS_ID}`}>{tCollab('startProject')}</a>
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
          {canCreate && (
            <li>
              <a
                href={`#${STARTERS_ID}`}
                className="flex h-full min-h-40 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-5 text-center transition-colors hover:border-ccm-sea/50 hover:bg-ccm-sky/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-ccm-sky/20 text-ccm-sea">
                  <Plus className="size-5" aria-hidden />
                </span>
                <span className="font-heading font-semibold text-ccm-midnight">{tCollab('startCardTitle')}</span>
                <span className="text-sm text-muted-foreground">{tCollab('startCardBody')}</span>
              </a>
            </li>
          )}
        </ul>
      )}
      {canCreate && <StarterIdeas id={STARTERS_ID} />}
    </div>
  )

  const suggestEvent = (
    <Button asChild variant="outline" className="min-h-[44px] gap-2">
      <Link href="/events/suggest">
        <Plus className="size-4" aria-hidden />
        {tEvents('submit')}
      </Link>
    </Button>
  )

  const eventsPanel =
    events.length === 0 ? (
      <WorkspaceEmptyState
        icon={CalendarDays}
        title={tCollab('eventsEmptyTitle')}
        body={tCollab('eventsEmptyBody')}
        action={suggestEvent}
      />
    ) : (
      <div className="space-y-4">
        <div className="flex justify-end">{suggestEvent}</div>
        {events.map((e) => (
          <EventCard key={e._id} event={e} signedIn={!!userId} labels={eventLabels} />
        ))}
      </div>
    )

  const shell = (peoplePanel: React.ReactNode, openCount = 0) => (
    <PageContainer>
      <CollabHero
        openCount={openCount}
        projectCount={projects.length}
        canCreate={canCreate}
        showPeople={access.people}
        illustration={collaborateHeader}
      />
      {access.workspaces.see && <MyWorkspaces workspaces={myWorkspaces} />}
      <div id={COLLAB_TABS_ID} className="scroll-mt-24">
        <CollabTabs projects={projectsPanel} people={peoplePanel} events={eventsPanel} />
      </div>
      <HashScroll />
    </PageContainer>
  )

  try {
    // Parse filter params via the shared codec (INCLUSION model):
    // []   = no filter for that category (show everyone)
    // [..] = filter to that subset
    const workTypesFilter = decodeFilterParam(workTypes)
    const expertiseFilter = decodeFilterParam(expertiseAreas)
    const communitiesFilter = decodeFilterParam(communitiesParam)
    // Open to collaborate (spec C4): only while the team has it on.
    const openOnly = access.people && decodeOpenParam(openParam)
    let openCount = 0

    // Fetch user to get their communities for prioritization
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        communityMemberships: {
          include: {
            community: true
          }
        }
      }
    })

    // Get user's regional community IDs
    const userCommunityIds = currentUser?.communityMemberships
      .filter(m => m.community.type === 'REGIONAL')
      .map(m => m.community.id) || []

    // Fetch all regional communities
    const allCommunities = await prisma.community.findMany({
      where: { type: 'REGIONAL' },
      orderBy: { name: 'asc' }
    })

    // Sort communities: user's communities first
    const sortedCommunities = [
      ...allCommunities.filter(c => userCommunityIds.includes(c.id)),
      ...allCommunities.filter(c => !userCommunityIds.includes(c.id))
    ]

    // Optimized: Fetch ALL users with filters in a single query (not N+1)
    // Then group them by community on the server side
    // Sliced users for display + the TRUE pre-slice match count per community,
    // so carousel headers never claim a number the slice cap made up.
    const communityUsersMap: Record<string, { users: LocalizedUser[]; total: number }> = {}

    // Build single query with the decoded filters (empty array = no filter).
    const result = await UserService.getUsersForCollaborate(
      {
        searchQuery: search,
        useFuzzySearch: Boolean(search),
        workTypes: workTypesFilter.length ? workTypesFilter : undefined,
        expertiseAreas: expertiseFilter.length ? expertiseFilter : undefined,
        communityIds: communitiesFilter.length ? communitiesFilter : undefined
      },
      1,
      1000, // Whole-pool fetch (≈700 users today) so per-community counts are true
      {
        locale,
        isAuthenticated: true
      }
    )

    // Group users by their communities (users can appear in multiple carousels)
    if (result.success && result.data.data.length > 0) {
      // People open to collaborating come first (or alone, with ?open=1).
      openCount = result.data.data.filter((u) => (u as { openToCollaboration?: boolean | null }).openToCollaboration === true).length
      const allUsers = access.people ? openFirst(result.data.data as Array<LocalizedUser & { openToCollaboration?: boolean | null }>, openOnly) : result.data.data

      // Group users by their regional communities
      for (const community of sortedCommunities) {
        const communityName = community.regionalName || community.name
        const usersInCommunity = allUsers.filter(user => {
          // Type assertion: transformToLocalizedUser includes relations via spread
          const userWithRelations = user as LocalizedUser & {
            communityMemberships?: Array<{ communityId: string }>
          }
          return userWithRelations.communityMemberships?.some((m) => m.communityId === community.id)
        })

        if (usersInCommunity.length > 0) {
          communityUsersMap[communityName] = {
            // Limit to 20 per carousel; contact details never reach the page.
            users: usersInCommunity.slice(0, 20).map((u) => withoutContact(u) as LocalizedUser),
            total: usersInCommunity.length,
          }
        }
      }
    }

    // Fetch users without regional communities (No Community carousel).
    // Only when NO community filter is active — filtering to a subset of
    // communities must not leak the "No Regional Community" group.
    const shouldFetchNoCommunity = communitiesFilter.length === 0

    let noCommunityResult
    if (shouldFetchNoCommunity) {
      noCommunityResult = await UserService.getUsersForCollaborate(
        {
          searchQuery: search,
          useFuzzySearch: Boolean(search),
          workTypes: workTypesFilter.length ? workTypesFilter : undefined,
          expertiseAreas: expertiseFilter.length ? expertiseFilter : undefined,
          excludeRegionalCommunities: true // Special flag for "no community" users
        },
        1,
        20,
        {
          locale,
          isAuthenticated: true
        }
      )
    }

    if (noCommunityResult?.success && noCommunityResult.data.data.length > 0) {
      communityUsersMap['No Regional Community'] = {
        users: (access.people ? openFirst(noCommunityResult.data.data as Array<LocalizedUser & { openToCollaboration?: boolean | null }>, openOnly) : noCommunityResult.data.data).map((u) => withoutContact(u) as LocalizedUser),
        total: noCommunityResult.data.total ?? noCommunityResult.data.data.length,
      }
    }

    // Seed each card's Connect button with the viewer's existing request so a
    // reload does not offer a fresh button (M7). One query over the visible
    // members; a failure here must not take the page down, so it degrades to
    // "no known status" and the action remains the source of truth on click.
    const contactStatuses = await getContactStatuses(
      userId,
      Object.values(communityUsersMap).flatMap((group) => group.users.map((u) => u.id))
    ).catch((error: unknown) => {
      console.error('Collaborate page contact-status fetch error:', error)
      return {}
    })

    return shell(
      <Suspense fallback={<CollaborateSkeleton />}>
        <CollaboratePageClient
          initialCommunityUsers={communityUsersMap}
          communities={sortedCommunities}
          userCommunityIds={userCommunityIds}
          contactStatuses={contactStatuses}
          locale={locale}
          initialSearch={search}
          initialFilters={{
            workTypes: workTypesFilter,
            expertiseAreas: expertiseFilter,
            communities: communitiesFilter,
            open: openOnly
          }}
          openCount={openCount}
          embedded
        />
      </Suspense>,
      openCount
    )
  } catch (error) {
    console.error('Collaborate page data fetch error:', error)
    // Return a minimal page with empty data so the client can still render
    return shell(
      <Suspense fallback={<CollaborateSkeleton />}>
        <CollaboratePageClient
          initialCommunityUsers={{}}
          communities={[]}
          userCommunityIds={[]}
          locale={locale}
          initialSearch={search}
          initialFilters={{
            workTypes: null,
            expertiseAreas: null,
            communities: null
          }}
          embedded
        />
      </Suspense>
    )
  }
}

function CollaborateSkeleton() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="h-8 w-48 bg-muted animate-pulse rounded" />
        <div className="h-4 w-72 bg-muted animate-pulse rounded mt-2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="h-64 bg-muted animate-pulse rounded" />
        </aside>
        <main className="lg:col-span-3">
          <div className="h-10 bg-muted animate-pulse rounded mb-6" />
          <div className="space-y-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-4">
                <div className="h-6 w-40 bg-muted animate-pulse rounded" />
                <div className="flex gap-4">
                  {[1, 2, 3].map(j => (
                    <div key={j} className="h-48 w-80 bg-muted animate-pulse rounded flex-shrink-0" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
