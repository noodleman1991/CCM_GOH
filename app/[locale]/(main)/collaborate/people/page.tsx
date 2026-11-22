import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { auth } from '@clerk/nextjs/server'
import { ArrowLeft } from 'lucide-react'
import { Link, redirect } from '@/i18n/navigation'
import { CollaboratePageClient } from '../page-client'
import { PageContainer } from '@/components/ui/page-container'
import { getCollaborationAccessFor } from '@/lib/collaboration/access-server'
import { getActor } from '@/lib/authz'
import { decodeFilterParam, decodeOpenParam } from '@/lib/collaborate-filters'
import { getPeoplePageData } from '@/lib/collaborate/people-page-data'
import type { SupportedLocale } from '@/types/prisma'

interface PeoplePageProps {
  params: Promise<{ locale: SupportedLocale }>
  searchParams: Promise<{
    search?: string
    workTypes?: string
    expertiseAreas?: string
    communities?: string
    open?: string
  }>
}

export async function generateMetadata({ params }: PeoplePageProps): Promise<Metadata> {
  const { locale } = await params
  const [t, tc] = await Promise.all([
    getTranslations({ locale, namespace: 'collabSpace' }),
    getTranslations({ locale, namespace: 'collaborate' }),
  ])
  return { title: `${t('peoplePageTitle')} · ${tc('pageTitle')}`, description: tc('pageDescription') }
}

/**
 * Collaborate → People: everyone once, ranked for the viewer, with search
 * and filters in the URL (lib/collaborate-filters.ts, inclusion model:
 * [] = no filter).
 */
export default async function CollaboratePeoplePage({ params, searchParams }: PeoplePageProps) {
  const { locale } = await params
  const { search, workTypes, expertiseAreas, communities, open } = await searchParams

  let userId: string | null = null
  try {
    userId = (await auth()).userId
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'digest' in error) throw error
    console.error('People page auth error:', error)
  }
  if (!userId) return redirect({ href: '/sign-in?redirect=/collaborate/people', locale })

  const [t, tc, access] = await Promise.all([
    getTranslations({ locale, namespace: 'collabSpace' }),
    getTranslations({ locale, namespace: 'collaborate' }),
    getActor().then((actor) => getCollaborationAccessFor(actor)),
  ])

  const query = {
    search,
    workTypes: decodeFilterParam(workTypes),
    expertiseAreas: decodeFilterParam(expertiseAreas),
    communities: decodeFilterParam(communities),
    // "Open to collaborate" only while the team has it on.
    open: access.people && decodeOpenParam(open),
  }
  const people = await getPeoplePageData(userId, locale, query, { openFirst: access.people })

  return (
    <PageContainer>
      <header className="mb-8">
        <Link
          href="/collaborate"
          className="mb-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden />
          {t('backToCollaborate')}
        </Link>
        <h1 className="font-heading text-3xl font-bold text-balance text-ccm-midnight md:text-4xl">{t('peoplePageTitle')}</h1>
        <p className="mt-2 max-w-2xl text-pretty text-muted-foreground md:text-lg">{tc('pageDescription')}</p>
      </header>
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
    </PageContainer>
  )
}
