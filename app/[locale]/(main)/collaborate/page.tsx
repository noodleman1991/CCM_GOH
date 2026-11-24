import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { auth } from '@clerk/nextjs/server'
import { redirect } from '@/i18n/navigation'
import { ProjectCard } from '@/components/collaborate/project-card'
import { getMyRecentWorkspaces, getPublicProjects } from '@/lib/collaboration/public-list'
import { getAllApprovedEvents } from '@/lib/content/discovery'
import { isUpcoming } from '@/lib/events/listing'
import { EventCard } from '@/components/events/event-card'
import { CollabHero, COLLAB_SECTIONS } from '@/components/collaborate/collab-hero'
import { CollabSection } from '@/components/collaborate/collab-section'
import { MyWorkspaces } from '@/components/collaborate/my-workspaces'
import { PeoplePreview } from '@/components/collaborate/people-preview'
import { StarterIdeas } from '@/components/collaborate/starter-ideas'
import { OpenToCollaborateCard } from '@/components/collaborate/open-to-collaborate-card'
import { WorkspaceEmptyState } from '@/components/collaboration/workspace-empty-state'
import { getHubIllustrations } from '@/lib/content/illustrations'
import { PageContainer } from '@/components/ui/page-container'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { CalendarDays, FolderKanban, Plus } from 'lucide-react'
import { getCollaborationAccessFor } from '@/lib/collaboration/access-server'
import { getActor } from '@/lib/authz'
import { getPeoplePageData } from '@/lib/collaborate/people-page-data'
import type { SupportedLocale } from '@/types/prisma'

/** People shown on this page; the rest are on Collaborate → People. */
const PEOPLE_PREVIEW = 6
const EVENTS_PREVIEW = 3

interface CollaboratePageProps {
  params: Promise<{ locale: SupportedLocale }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ params }: CollaboratePageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'collaborate' })
  return { title: t('pageTitle'), description: t('pageDescription') }
}

/** The signed-in member, or null (an auth failure counts as signed out). */
async function signedInUserId(): Promise<string | null> {
  try {
    return (await auth()).userId
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'digest' in error) throw error
    console.error('Collaborate page auth error:', error)
    return null
  }
}

/** Old links (?tab=people&search=…) still land in the right place. */
const PEOPLE_PARAMS = ['search', 'workTypes', 'expertiseAreas', 'communities', 'open'] as const

/**
 * Collaborate: one page, no tabs. The people you could work with, what you
 * could make together, projects open to join and events to meet people at,
 * each a short section with a way to see everything.
 */
export default async function CollaboratePage({ params, searchParams }: CollaboratePageProps) {
  const { locale } = await params
  const sp = await searchParams

  const userId = await signedInUserId()
  if (!userId) return redirect({ href: '/sign-in?redirect=/collaborate', locale })

  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)
  if (first(sp.tab) === 'people' || PEOPLE_PARAMS.some((k) => first(sp[k]))) {
    const qs = new URLSearchParams()
    for (const k of PEOPLE_PARAMS) {
      const v = first(sp[k])
      if (v) qs.set(k, v)
    }
    redirect({ href: `/collaborate/people${qs.size ? `?${qs}` : ''}`, locale })
  }

  const [t, tEvents, projects, events, access, myWorkspaces, { collaborateHeader }] = await Promise.all([
    getTranslations({ locale, namespace: 'collabSpace' }),
    getTranslations({ locale, namespace: 'events' }),
    getPublicProjects().catch(() => []),
    getAllApprovedEvents(locale)
      .then((all) =>
        all.filter((e) => e.startAt && isUpcoming({ startAt: e.startAt, endAt: e.endAt }, new Date())).slice(0, EVENTS_PREVIEW)
      )
      .catch(() => []),
    getActor().then((actor) => getCollaborationAccessFor(actor)),
    getMyRecentWorkspaces().catch(() => []),
    getHubIllustrations().catch(() => ({ collaborateHeader: undefined })),
  ])
  const canCreate = access.workspaces.create

  const people = await getPeoplePageData(
    userId,
    locale,
    { workTypes: [], expertiseAreas: [], communities: [], open: false },
    { openFirst: access.people, limit: PEOPLE_PREVIEW }
  )
  const { suggested, people: rest, total, viewerHasFocus, viewerOpen } = people.directory
  const preview = [...suggested, ...rest].slice(0, PEOPLE_PREVIEW)
  const everyone = total + suggested.length

  const eventLabels = {
    community: tEvents('scopeCommunity'),
    project: tEvents('scopeProject'),
    modeOnline: tEvents('modeOnline'),
    modeInPerson: tEvents('modeInPerson'),
    modeHybrid: tEvents('modeHybrid'),
  }
  const suggestEvent = (
    <Button asChild variant="outline" className="min-h-[44px] gap-2 font-body">
      <Link href="/events/suggest">
        <Plus className="size-4" aria-hidden />
        {tEvents('submit')}
      </Link>
    </Button>
  )

  return (
    <PageContainer>
      <CollabHero canCreate={canCreate} showSearch={everyone > 0} illustration={collaborateHeader} />

      <div className="space-y-14">
        {access.workspaces.see && myWorkspaces.length > 0 && <MyWorkspaces workspaces={myWorkspaces} />}

        {preview.length > 0 && (
          <CollabSection
            id={COLLAB_SECTIONS.people}
            title={suggested.length > 0 ? t('peopleTitle') : t('peopleTitleAll')}
            lede={suggested.length > 0 ? t('peopleLede') : t('peopleLedeAll')}
            more={{ href: '/collaborate/people', label: t('seeAllPeople', { count: everyone }) }}
          >
            <PeoplePreview
              people={preview}
              communities={people.communities}
              focusTopicLabels={people.focusTopicLabels}
              contactStatuses={people.contactStatuses}
              viewerHasFocus={viewerHasFocus}
            />
            {access.people && !viewerOpen && <OpenToCollaborateCard initiallyOpen={false} />}
          </CollabSection>
        )}

        {canCreate && <StarterIdeas id={COLLAB_SECTIONS.make} />}

        <CollabSection id={COLLAB_SECTIONS.projects} title={t('projectsTitle')} lede={t('projectsLede')}>
          {projects.length === 0 ? (
            <WorkspaceEmptyState
              icon={FolderKanban}
              title={t('projectsEmptyTitle')}
              body={t('projectsEmptyBody')}
              action={
                canCreate ? (
                  <Button asChild className="min-h-[44px]">
                    <a href={`#${COLLAB_SECTIONS.make}`}>{t('startProject')}</a>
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
            </ul>
          )}
        </CollabSection>

        <CollabSection
          id={COLLAB_SECTIONS.events}
          title={t('eventsTitle')}
          lede={t('eventsLede')}
          action={suggestEvent}
          more={events.length > 0 ? { href: '/events', label: t('allEvents') } : undefined}
        >
          {events.length === 0 ? (
            <WorkspaceEmptyState icon={CalendarDays} title={t('eventsEmptyTitle')} body={t('eventsEmptyBody')} />
          ) : (
            <div className="space-y-4">
              {events.map((e) => (
                <EventCard key={e._id} event={e} signedIn labels={eventLabels} />
              ))}
            </div>
          )}
        </CollabSection>
      </div>
    </PageContainer>
  )
}
