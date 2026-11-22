'use client'

/**
 * A person, as a card: who they are (face, name, role and place), what
 * they're about (their headline, or the start of their bio), why they're
 * worth a look to you (what you have in common), and a way to reach them.
 * Everything else is one click away on their profile.
 *
 * The whole card opens the profile through a stretched link on the name, so
 * Message and Connect are real buttons beside the link rather than inside it.
 * Cards in a row share a height and keep their buttons on one line at the
 * bottom. Shows only what the member chose to show (showWorkDetails,
 * showLocation).
 */

import { useSyncExternalStore } from 'react'
import { useUser } from '@clerk/nextjs'
import { useTranslations } from 'next-intl'
import { Sparkles } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { PersonAvatar } from '@/components/people/person-avatar'
import { ConnectButton } from '@/components/people/connect-button'
import { MessageUserButton } from '@/components/messaging/message-user-button'
import { EXPERTISE_KEY, WORK_TYPE_KEY, keyFor } from '@/lib/collaborate/labels'
import { useCollaboration } from '@/hooks/use-collaboration'
import type { LocalizedUser } from '@/types/prisma'
import type { RequestStatus } from '@/generated/prisma'

/** Chips on a card; the rest are on the profile. */
const MAX_TOPICS = 3

interface CollaborateUserCardProps {
  /** The viewer's contact request with this member, so a reload keeps "Requested". */
  contactStatus?: RequestStatus | null
  /** What this member shares with the viewer, already in words. Shown as one "In common" line. */
  inCommon?: string[]
  user: LocalizedUser & {
    headline?: string | null
    openToCollaboration?: boolean | null
  }
  className?: string
}

// Hydration-safe "mounted" (no effect): the card streams inside Suspense, where
// the server can render signed-out while the client hydrates signed-in.
const subscribeNoop = () => () => {}
const snapshotTrue = () => true
const snapshotFalse = () => false

export function CollaborateUserCard({ user, contactStatus, inCommon, className }: CollaborateUserCardProps) {
  const t = useTranslations('collaborate.userCard')
  const tWorkTypes = useTranslations('profile.work.types')
  const tExpertise = useTranslations('profile.work.expertise')
  const { isSignedIn, user: viewer } = useUser()
  const access = useCollaboration()
  const mounted = useSyncExternalStore(subscribeNoop, snapshotTrue, snapshotFalse)

  const name = user.displayName || user.username || ''
  const role = user.showWorkDetails ? [user.position, user.organization].filter(Boolean).join(', ') : ''
  const place = user.showLocation ? [user.city, user.country].filter(Boolean).join(', ') : ''
  const about = user.headline || user.bio
  // Fields first (what they know), then the kind of work they do.
  const topics = user.showWorkDetails
    ? [
        ...(user.expertiseAreas ?? []).map((v) => tExpertise(keyFor(EXPERTISE_KEY, v))),
        ...(user.workTypes ?? []).map((v) => tWorkTypes(keyFor(WORK_TYPE_KEY, v))),
      ]
    : []

  const self = viewer?.id === user.id
  const pendingOrConnected = contactStatus === 'PENDING' || contactStatus === 'ACCEPTED'
  const showActions =
    mounted && isSignedIn && !self && (access.messages || (access.people && (user.openToCollaboration || pendingOrConnected)))

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-3 rounded-2xl border bg-card p-4 transition-[border-color,box-shadow] duration-200',
        'hover:border-ccm-sea/40 hover:shadow-md focus-within:border-ccm-sea/40',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <PersonAvatar
          name={name}
          image={user.image}
          initials={user.initials}
          decorative
          className={cn(
            'size-12 text-base',
            user.openToCollaboration && 'ring-2 ring-ccm-sea/70 ring-offset-2 ring-offset-card'
          )}
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-base font-semibold leading-snug text-ccm-midnight">
            {/* Stretched over the card: the whole card opens the profile. */}
            <Link
              href={`/profiles/${user.username}`}
              className="line-clamp-2 break-words outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-ccm-sea group-hover:text-ccm-sea"
            >
              <bdi>{name}</bdi>
            </Link>
          </h3>
          {(role || place) && (
            <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
              <bdi>{[role, place].filter(Boolean).join(' · ')}</bdi>
            </p>
          )}
          {user.openToCollaboration && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-ccm-sea">
              <span className="size-1.5 rounded-full bg-ccm-sea" aria-hidden />
              {t('openToCollaborate')}
            </p>
          )}
        </div>
      </div>

      {about && (
        // Their own words, in their own direction (an English bio on an Arabic page reads left to right).
        <p dir="auto" className={cn('line-clamp-2 text-start text-sm', user.headline ? 'text-ccm-midnight' : 'text-muted-foreground')}>
          {about}
        </p>
      )}

      {/* Why this person is worth a look to you. */}
      {inCommon && inCommon.length > 0 && (
        <p className="flex items-start gap-1.5 rounded-lg bg-ccm-sky/15 px-2.5 py-1.5 text-xs text-ccm-midnight">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-ccm-sea" aria-hidden />
          <span>{t('inCommon', { items: inCommon.join(' · ') })}</span>
        </p>
      )}

      {topics.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label={t('topics')}>
          {topics.slice(0, MAX_TOPICS).map((label) => (
            <li key={label} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-ccm-midnight">
              {label}
            </li>
          ))}
          {topics.length > MAX_TOPICS && (
            <li className="rounded-full px-1.5 py-0.5 text-xs text-muted-foreground">
              {t('moreTopics', { count: topics.length - MAX_TOPICS })}
            </li>
          )}
        </ul>
      )}

      {/* Above the stretched link, so these are buttons, not part of it. */}
      {showActions && (
        <div className="relative z-10 mt-auto flex gap-2 pt-1">
          <MessageUserButton targetUserId={user.id} className="min-h-11 flex-1" />
          <ConnectButton
            person={{ id: user.id, name, openToCollaboration: user.openToCollaboration }}
            status={contactStatus}
            className="min-h-11 flex-1"
          />
        </div>
      )}
    </article>
  )
}
