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
import { decodeFilterParam, decodeOpenParam } from '@/lib/collaborate-filters'
import { getPeopleDirectory, type PeopleDirectory } from '@/lib/collaborate/people-directory'
import { getAboutYouContent } from '@/lib/content/onboarding-about-you'
import { prisma } from '@/lib/prisma'
import { getContactStatuses } from '@/lib/requests/contact-status'
import type { SupportedLocale } from '@/types/prisma'
import type { RequestStatus } from '@/generated/prisma'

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
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

  // People (Collaborate → People): everyone once, ranked for this viewer.
  // Filters use the shared codec (inclusion model: [] = no filter).
  const query = {
    search,
    workTypes: decodeFilterParam(workTypes),
    expertiseAreas: decodeFilterParam(expertiseAreas),
    communities: decodeFilterParam(communitiesParam),
    // Open to collaborate (spec C4): only while the team has it on.
    open: access.people && decodeOpenParam(openParam),
  }
  const viewerId = userId as string

  // A failure here leaves a quiet, empty People tab; the rest of the page works.
  const empty: PeopleDirectory = { suggested: [], people: [], total: 0, openCount: 0, viewerHasFocus: true, viewerOpen: true }
  let people: {
    directory: PeopleDirectory
    communities: Array<{ id: string; name: string; regionalName: string | null }>
    focusTopicLabels: Record<string, string>
    contactStatuses: Record<string, RequestStatus>
  } = { directory: empty, communities: [], focusTopicLabels: {}, contactStatuses: {} }
  try {
    const [directory, communities, aboutYou] = await Promise.all([
      getPeopleDirectory(viewerId, locale, query, { openFirst: access.people }),
      prisma.community.findMany({
        where: { type: 'REGIONAL' },
        orderBy: { name: 'asc' },
        select: { id: true, name: true, regionalName: true },
      }),
      getAboutYouContent(locale).catch(() => ({ focusTopics: [] as { value: string; label: string }[] })),
    ])
    // Seed each card's Connect button with the viewer's existing request so a
    // reload does not offer a fresh button (M7). A failure here degrades to
    // "no known status"; the action remains the source of truth on click.
    const contactStatuses = await getContactStatuses(
      viewerId,
      [...directory.suggested, ...directory.people].map((u) => u.id)
    ).catch((error: unknown) => {
      console.error('Collaborate page contact-status fetch error:', error)
      return {}
    })
    people = {
      directory,
      communities,
      focusTopicLabels: Object.fromEntries(aboutYou.focusTopics.map((o) => [o.value, o.label])),
      contactStatuses,
    }
  } catch (error) {
    console.error('Collaborate page data fetch error:', error)
  }

  return shell(
    <Suspense fallback={<CollaborateSkeleton />}>
      <CollaboratePageClient
        directory={people.directory}
        focusTopicLabels={people.focusTopicLabels}
        communities={people.communities}
        contactStatuses={people.contactStatuses}
        locale={locale}
        initialSearch={search}
        initialFilters={query}
        embedded
      />
    </Suspense>,
    people.directory.openCount
  )
}

function CollaborateSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-11 w-full animate-pulse rounded-full bg-muted" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-56 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  )
}
