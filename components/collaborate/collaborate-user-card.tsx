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
import { PersonCardView, personCardLabels } from '@/components/people/person-card'
import { ConnectButton } from '@/components/people/connect-button'
import { MessageUserButton } from '@/components/messaging/message-user-button'
import { EXPERTISE_KEY, WORK_TYPE_KEY, keyFor } from '@/lib/collaborate/labels'
import { useCollaboration } from '@/hooks/use-collaboration'
import type { LocalizedUser } from '@/types/prisma'
import type { RequestStatus } from '@/generated/prisma'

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
    <PersonCardView
      name={name}
      image={user.image}
      initials={user.initials}
      meta={[role, place].filter(Boolean).join(' · ')}
      open={user.openToCollaboration}
      about={about}
      aboutIsHeadline={Boolean(user.headline)}
      inCommon={inCommon}
      topics={topics}
      href={`/profiles/${user.username}`}
      labels={personCardLabels(t)}
      className={className}
      actions={
        showActions ? (
          <>
            <MessageUserButton targetUserId={user.id} className="min-h-11 flex-1" />
            <ConnectButton
              person={{ id: user.id, name, openToCollaboration: user.openToCollaboration }}
              status={contactStatus}
              className="min-h-11 flex-1"
            />
          </>
        ) : undefined
      }
    />
  )
}
