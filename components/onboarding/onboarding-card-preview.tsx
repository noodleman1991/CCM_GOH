"use client"

import { useUser } from "@clerk/nextjs"
import { useWatch } from "react-hook-form"
import { useTranslations } from "next-intl"
import { Eye } from "lucide-react"
import { PersonCardView, personCardLabels } from "@/components/people/person-card"
import type { OnboardingForm, OnboardingUserManagementOptions } from "./types"

/**
 * The member's card, filling in as they answer: the same card people see on
 * Collaborate. It follows the privacy switches too, so hiding your location
 * or work details takes them off the card while you watch.
 */
export function OnboardingCardPreview({
  form,
  options,
}: {
  form: OnboardingForm
  options: OnboardingUserManagementOptions | null | undefined
}) {
  const t = useTranslations("onboarding.preview")
  const tCard = useTranslations("collaborate.userCard")
  const { user } = useUser()
  const values = useWatch({ control: form.control })

  const basic = values.basicInfo ?? {}
  const work = values.workInfo ?? {}
  const about = values.aboutYou ?? {}
  const privacy = values.privacy ?? {}
  const showWork = privacy.showWorkDetails !== false
  const showPlace = privacy.showLocation !== false

  const name = [basic.firstName, basic.lastName].filter(Boolean).join(" ").trim()
  const labelOf = (list: { _id: string; label: string }[] | undefined, ids: (string | undefined)[] | undefined) =>
    (ids ?? []).map((id) => list?.find((o) => o._id === id)?.label).filter((x): x is string => Boolean(x))
  const role = showWork ? [work.position, work.organization].filter(Boolean).join(", ") : ""
  const place = showPlace ? [basic.city, basic.country].filter(Boolean).join(", ") : ""
  const topics = showWork
    ? [...labelOf(options?.expertiseAreas, work.expertiseAreas), ...labelOf(options?.workTypes, work.workTypes)]
    : []

  return (
    <section aria-labelledby="onboarding-card-preview" className="space-y-3">
      <div>
        <h2 id="onboarding-card-preview" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ccm-midnight">
          <Eye className="size-4 text-ccm-sea" aria-hidden />
          {t("title")}
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">{t("lede")}</p>
      </div>
      <PersonCardView
        name={name || t("yourName")}
        image={user?.imageUrl}
        meta={[role, place].filter(Boolean).join(" · ") || undefined}
        open={about.openToCollaboration === true}
        about={about.headline || basic.bio || t("aboutPlaceholder")}
        aboutIsHeadline={Boolean(about.headline)}
        topics={topics}
        labels={personCardLabels(tCard)}
        className="shadow-sm"
      />
      {basic.username && (
        // Not `truncate`: on Arabic pages that class forces right-to-left (globals.css).
        <p className="break-all text-start text-xs text-muted-foreground" dir="ltr">
          /profiles/{basic.username}
        </p>
      )}
    </section>
  )
}
