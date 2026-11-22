"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { useTranslations, useLocale } from "next-intl"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "motion/react"
import { toast } from "sonner"

import { Form } from "@/components/ui/form"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { rtlLocales } from "@/i18n/routing"
import { ModernContentArea } from "./modern-content-area"
import { BasicInfoPanel } from "./panels/basic-info-panel"
import { WorkInfoPanel } from "./panels/work-info-panel"
import { AboutYouPanel } from "./panels/about-you-panel"
import { RecentWorkPanel } from "./panels/recent-work-panel"
import { PrivacyPanel } from "./panels/privacy-panel"
import { OnboardingCardPreview } from "./onboarding-card-preview"

import {
  createOnboardingSchema,
  defaultOnboardingValues,
  getStepFieldNames
} from "@/lib/schemas/onboarding-schema"
import type {
  OnboardingContent,
  OnboardingFormValues,
  OnboardingTaxonomyOption,
  OnboardingUserData,
  OnboardingUserManagementOptions
} from "./types"
import { track } from "@/lib/analytics/events"
import type { AboutYouContent } from "@/lib/content/onboarding-about-you"

const ONBOARDING_STEP_NAMES: Record<string, "welcome" | "basic_info" | "work_info" | "about_you" | "recent_work" | "privacy" | "review"> = {
  welcome: "welcome",
  basicInfo: "basic_info",
  workInfo: "work_info",
  aboutYou: "about_you",
  recentWork: "recent_work",
  privacy: "privacy",
  review: "review",
}

interface ModernOnboardingContainerProps {
  initialData?: OnboardingUserData | null
  userManagementOptions: OnboardingUserManagementOptions | null | undefined
  sanityContent: OnboardingContent | null | undefined
  /** Step 3's words and choices (Settings → Onboarding → About you). */
  aboutYou?: AboutYouContent | null
  /** The prompts a member can pick from, in their language. */
  prompts?: { id: string; prompt: string }[]
}

// sessionStorage key for in-progress onboarding state (step + form values).
// Session-scoped on purpose: survives refreshes, not cross-device/staleness.
const PROGRESS_STORAGE_KEY = "onboarding-progress-v2"
/** Drafts saved by the seven-step flow: their answers carry over, their step number doesn't. */
const OLD_PROGRESS_STORAGE_KEY = "onboarding-progress"

/**
 * A draft saved before the About you step existed kept the headline and
 * motivation in basic info and "open to collaborate" in work: carry them over
 * so a member mid-onboarding loses nothing.
 */
function withAboutYouStep(values: Record<string, unknown>): OnboardingFormValues {
  if (values.aboutYou && typeof values.aboutYou === "object") return values as OnboardingFormValues
  const basic = (values.basicInfo ?? {}) as Record<string, unknown>
  const work = (values.workInfo ?? {}) as Record<string, unknown>
  const { headline, motivation, ...basicInfo } = basic
  const { openToCollaboration, collaborationInterests, ...workInfo } = work
  return {
    ...values,
    basicInfo,
    workInfo,
    aboutYou: { ...defaultOnboardingValues.aboutYou, headline, motivation, openToCollaboration, collaborationInterests },
  } as OnboardingFormValues
}

export function ModernOnboardingContainer({
  initialData,
  userManagementOptions,
  sanityContent,
  aboutYou,
  prompts
}: ModernOnboardingContainerProps) {
  const router = useRouter()
  const t = useTranslations("onboarding")
  const validationT = useTranslations("errors.validation")
  const locale = useLocale()
  const isRTL = rtlLocales.includes(locale)

  // Use initialData passed from server component
  const user = initialData

  // Form and state management
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)

  // Create dynamic schema — CMS-supplied messages win, otherwise the
  // localized messages from the onboarding.validation namespace.
  const cmsValidation = sanityContent?.validationMessages
  const dynamicSchema = createOnboardingSchema({
    basicInfo: {
      firstName: cmsValidation?.basicInfo?.firstName || t("validation.basicInfo.firstName"),
      lastName: cmsValidation?.basicInfo?.lastName || t("validation.basicInfo.lastName"),
      username: cmsValidation?.basicInfo?.username || t("validation.basicInfo.username"),
      usernameMax: cmsValidation?.basicInfo?.usernameMax || t("validation.basicInfo.usernameMax"),
      usernamePattern: cmsValidation?.basicInfo?.usernamePattern || t("validation.basicInfo.usernamePattern"),
      bio: cmsValidation?.basicInfo?.bio || t("validation.basicInfo.bio"),
      country: cmsValidation?.basicInfo?.country || t("validation.basicInfo.country"),
      city: cmsValidation?.basicInfo?.city || t("validation.basicInfo.city"),
      preferredLanguage: cmsValidation?.basicInfo?.preferredLanguage || t("validation.basicInfo.preferredLanguage")
    },
    workInfo: {
      workTypes: cmsValidation?.workInfo?.workTypes || t("validation.workInfo.workTypes"),
      expertiseAreas: cmsValidation?.workInfo?.expertiseAreas || t("validation.workInfo.expertiseAreas"),
      workBio: cmsValidation?.workInfo?.workBio || t("validation.workInfo.workBio"),
      linkedinUrl: cmsValidation?.workInfo?.linkedinUrl || t("validation.workInfo.linkedinUrl"),
      websiteUrl: cmsValidation?.workInfo?.websiteUrl || t("validation.workInfo.websiteUrl"),
      socialLinkUrl: cmsValidation?.workInfo?.socialLinkUrl || t("validation.workInfo.socialLinkUrl"),
      socialLinkPlatform: cmsValidation?.workInfo?.socialLinkPlatform || t("validation.workInfo.socialLinkPlatform")
    },
    recentWork: {
      title: cmsValidation?.recentWork?.title || t("validation.recentWork.title"),
      titleMax: cmsValidation?.recentWork?.titleMax || t("validation.recentWork.titleMax"),
      description: cmsValidation?.recentWork?.description || t("validation.recentWork.description"),
      descriptionMax: cmsValidation?.recentWork?.descriptionMax || t("validation.recentWork.descriptionMax"),
      link: cmsValidation?.recentWork?.link || t("validation.recentWork.link"),
      startDate: cmsValidation?.recentWork?.startDate || t("validation.recentWork.startDate")
    }
  })

  // Helper function to map Sanity IDs to enum keys (for submission)
  // Filters out IDs that have no matching key to prevent raw Sanity IDs from reaching the API
  const mapSanityToEnumKeys = (sanityIds: string[], sanityData: OnboardingTaxonomyOption[]): string[] => {
    return sanityIds
      .map(id => {
        const item = sanityData.find(d => d._id === id)
        return item?.key
      })
      .filter((key): key is string => !!key)
  }

  // Helper function to reverse map enum keys to Sanity IDs (for pre-population)
  const mapEnumKeysToSanityIds = (enumKeys: string[], sanityData: OnboardingTaxonomyOption[]): string[] => {
    return enumKeys
      .map(enumKey => {
        const item = sanityData.find(d => d.key === enumKey)
        return item?._id
      })
      .filter(Boolean) as string[] // Remove any undefined values
  }

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(dynamicSchema),
    defaultValues: {
      ...defaultOnboardingValues,
      // Pre-populate with user data from server
      basicInfo: {
        ...defaultOnboardingValues.basicInfo,
        firstName: user?.firstName || defaultOnboardingValues.basicInfo.firstName,
        lastName: user?.lastName || defaultOnboardingValues.basicInfo.lastName,
        username: user?.username || defaultOnboardingValues.basicInfo.username,
        bio: user?.bio || defaultOnboardingValues.basicInfo.bio,
        pronouns: user?.pronouns || "",
        languages: user?.languages || [],
        ageGroup: user?.ageGroup || defaultOnboardingValues.basicInfo.ageGroup,
        country: user?.country || defaultOnboardingValues.basicInfo.country,
        city: user?.city || defaultOnboardingValues.basicInfo.city,
        preferredLanguage: user?.preferredLanguage || (locale.toUpperCase() as "EN" | "ES" | "FR" | "AR") || defaultOnboardingValues.basicInfo.preferredLanguage,
      },
      workInfo: {
        ...defaultOnboardingValues.workInfo,
        workTypes: user?.workTypes
          ? mapEnumKeysToSanityIds(user.workTypes, userManagementOptions?.workTypes || [])
          : defaultOnboardingValues.workInfo.workTypes,
        expertiseAreas: user?.expertiseAreas
          ? mapEnumKeysToSanityIds(user.expertiseAreas, userManagementOptions?.expertiseAreas || [])
          : defaultOnboardingValues.workInfo.expertiseAreas,
        communityIds: user?.communityIds || defaultOnboardingValues.workInfo.communityIds,
        organization: user?.organization || defaultOnboardingValues.workInfo.organization,
        position: user?.position || defaultOnboardingValues.workInfo.position,
        workBio: user?.workBio || defaultOnboardingValues.workInfo.workBio,
        linkedinProfile: user?.linkedinProfile || defaultOnboardingValues.workInfo.linkedinProfile,
        otherSocialLinks: user?.otherSocialLinks || defaultOnboardingValues.workInfo.otherSocialLinks,
        personalWebsite: user?.personalWebsite || defaultOnboardingValues.workInfo.personalWebsite,
      },
      aboutYou: {
        ...defaultOnboardingValues.aboutYou,
        headline: user?.headline || "",
        motivation: user?.motivation || "",
        lookingFor: user?.lookingFor || [],
        focusTopics: user?.focusTopics || [],
        openToCollaboration: user?.openToCollaboration ?? false,
        collaborationInterests: user?.collaborationInterests || "",
      },
      recentWork: user?.recentWork || defaultOnboardingValues.recentWork,
      privacy: {
        ...defaultOnboardingValues.privacy,
        isSearchable: user?.isSearchable ?? defaultOnboardingValues.privacy.isSearchable,
        profileVisibility: user?.profileVisibility || defaultOnboardingValues.privacy.profileVisibility,
        showEmail: user?.showEmail ?? defaultOnboardingValues.privacy.showEmail,
        showPhoneNumber: user?.showPhoneNumber ?? defaultOnboardingValues.privacy.showPhoneNumber,
        showWorkDetails: user?.showWorkDetails ?? defaultOnboardingValues.privacy.showWorkDetails,
        showSocialLinks: user?.showSocialLinks ?? defaultOnboardingValues.privacy.showSocialLinks,
        showLocation: user?.showLocation ?? defaultOnboardingValues.privacy.showLocation,
      }
    },
    mode: "onChange"
  })

  // Steps configuration. Five short steps; your card fills in beside them, so
  // there's no separate welcome or review page. The first step opens with a
  // one-line welcome; the last one finishes.
  const steps = [
    {
      id: "basicInfo",
      label: t("rail.you"),
      title: sanityContent?.basicInfoTitle || t("steps.basicInfo.title"),
      panel: BasicInfoPanel,
      isOptional: false
    },
    {
      id: "workInfo",
      label: t("rail.work"),
      title: sanityContent?.workInfoTitle || t("steps.workInfo.title"),
      panel: WorkInfoPanel,
      isOptional: false
    },
    {
      id: "aboutYou",
      label: t("rail.care"),
      title: aboutYou?.title || t("steps.aboutYou.title"),
      panel: AboutYouPanel,
      isOptional: true
    },
    {
      id: "recentWork",
      label: t("rail.recentWork"),
      title: sanityContent?.recentWorkTitle || t("steps.recentWork.title"),
      panel: RecentWorkPanel,
      isOptional: true
    },
    {
      id: "privacy",
      label: t("rail.privacy"),
      title: sanityContent?.privacyTitle || t("steps.privacy.title"),
      panel: PrivacyPanel,
      isOptional: false
    },
  ]

  const lastStep = steps.length - 1

  // --- Progress persistence (sessionStorage) ---
  // Only touched inside effects/handlers — never during render (SSR-safe).
  const totalSteps = steps.length
  const currentStepRef = useRef(currentStep)
  currentStepRef.current = currentStep

  // Product analytics (Slice 11): the onboarding funnel, one event per panel
  // shown. Step index and name only.
  const currentStepId = steps[currentStep]?.id
  useEffect(() => {
    if (!currentStepId) return
    void track("onboarding_step_viewed", { step_index: currentStep, step_name: ONBOARDING_STEP_NAMES[currentStepId] ?? "welcome" })
  }, [currentStep, currentStepId])

  // Restore saved progress on mount (ignore malformed payloads)
  const restoredRef = useRef(false)
  useEffect(() => {
    if (restoredRef.current) return
    restoredRef.current = true
    try {
      const current = sessionStorage.getItem(PROGRESS_STORAGE_KEY)
      const raw = current ?? sessionStorage.getItem(OLD_PROGRESS_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw)
      const saved = current ? parsed : { values: parsed?.values }
      if (!saved || typeof saved !== "object") return
      if (saved.values && typeof saved.values === "object" && typeof saved.values.basicInfo === "object") {
        // keepDefaultValues so the server-provided data stays the baseline
        form.reset(withAboutYouStep(saved.values), { keepDefaultValues: true })
      }
      if (
        typeof saved.step === "number" &&
        Number.isInteger(saved.step) &&
        saved.step >= 0 &&
        saved.step < totalSteps
      ) {
        setCurrentStep(saved.step)
      }
    } catch {
      // Malformed or unavailable storage — start fresh
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const persistProgress = useCallback(() => {
    try {
      sessionStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify({ step: currentStepRef.current, values: form.getValues() })
      )
    } catch {
      // Storage full/unavailable — persistence is best-effort
    }
  }, [form])

  // Persist immediately on step change
  useEffect(() => {
    persistProgress()
  }, [currentStep, persistProgress])

  // Persist form value changes, debounced ~500ms
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined
    const subscription = form.watch(() => {
      if (timeout) clearTimeout(timeout)
      timeout = setTimeout(persistProgress, 500)
    })
    return () => {
      subscription.unsubscribe()
      if (timeout) clearTimeout(timeout)
    }
  }, [form, persistProgress])

  // Validation logic
  const validateCurrentStep = useCallback(async (): Promise<boolean> => {
    setValidationError(null)

    const stepFieldNames = getStepFieldNames(steps[currentStep]?.id ?? "")
    if (stepFieldNames.length === 0) return true

    const isValid = await form.trigger(stepFieldNames)

    if (!isValid) {
      const errors = form.formState.errors
      console.log("Validation errors:", errors)
      setValidationError(validationT("requiredFields"))
    }

    return isValid
    // eslint-disable-next-line react-hooks/exhaustive-deps -- steps is rebuilt each render; its ids never change
  }, [currentStep, form, validationT])

  // Navigation handlers
  const nextStep = useCallback(async () => {
    const isValid = await validateCurrentStep()
    if (!isValid) return

    if (currentStep < lastStep) {
      setCurrentStep(currentStep + 1)
      setValidationError(null)
    }
  }, [currentStep, lastStep, validateCurrentStep])

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setValidationError(null)
    }
  }, [currentStep])

  /** Optional steps can be left for later. */
  const skipStep = useCallback(() => {
    setValidationError(null)
    setCurrentStep((s) => Math.min(s + 1, lastStep))
  }, [lastStep])

  /** When the finish is blocked, take the member to the step that needs them. */
  const goToFirstError = useCallback(() => {
    const errors = form.formState.errors as Record<string, unknown>
    const index = steps.findIndex((step) => getStepFieldNames(step.id).some((name) => errors[name]))
    if (index >= 0) setCurrentStep(index)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- steps is rebuilt each render; its ids never change
  }, [form])

  // Form submission
  const handleSubmit = async (data: OnboardingFormValues) => {
    setIsSubmitting(true)
    setValidationError(null)

    try {
      // Final validation of all required steps
      const isValid = await form.trigger(["basicInfo", "workInfo", "aboutYou", "privacy"])

      if (!isValid) {
        setValidationError(validationT("requiredFields"))
        goToFirstError()
        return
      }

      // Transform data to match expected format with proper mapping
      const submissionData = {
        // Basic info
        firstName: data.basicInfo.firstName,
        lastName: data.basicInfo.lastName,
        username: data.basicInfo.username,
        bio: data.basicInfo.bio,
        pronouns: data.basicInfo.pronouns,
        languages: data.basicInfo.languages || [],
        ageGroup: data.basicInfo.ageGroup,
        country: data.basicInfo.country,
        city: data.basicInfo.city,
        preferredLanguage: data.basicInfo.preferredLanguage,

        // Work info - map Sanity IDs to enum keys
        workTypes: mapSanityToEnumKeys(data.workInfo.workTypes || [], userManagementOptions?.workTypes || []),
        expertiseAreas: mapSanityToEnumKeys(data.workInfo.expertiseAreas || [], userManagementOptions?.expertiseAreas || []),
        communityIds: data.workInfo.communityIds || [],
        organization: data.workInfo.organization,
        position: data.workInfo.position,
        workBio: data.workInfo.workBio,
        linkedinProfile: data.workInfo.linkedinProfile,
        otherSocialLinks: data.workInfo.otherSocialLinks || [],
        personalWebsite: data.workInfo.personalWebsite,

        // About you — all optional; the API keeps only what was filled in
        headline: data.aboutYou?.headline,
        motivation: data.aboutYou?.motivation,
        lookingFor: data.aboutYou?.lookingFor || [],
        focusTopics: data.aboutYou?.focusTopics || [],
        promptId: data.aboutYou?.promptId,
        promptAnswer: data.aboutYou?.promptAnswer,
        openToCollaboration: data.aboutYou?.openToCollaboration,
        collaborationInterests: data.aboutYou?.collaborationInterests,

        // Recent work
        recentWork: data.recentWork || [],

        // Privacy
        isSearchable: data.privacy.isSearchable,
        profileVisibility: data.privacy.profileVisibility,
        showEmail: data.privacy.showEmail,
        showPhoneNumber: data.privacy.showPhoneNumber,
        showWorkDetails: data.privacy.showWorkDetails,
        showSocialLinks: data.privacy.showSocialLinks,
        showLocation: data.privacy.showLocation
      }

      // Submit with robust error handling
      let response
      try {
        response = await fetch('/api/onboarding/complete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(submissionData)
        })
      } catch (networkError) {
        console.error('❌ Network error during onboarding submission:', networkError)
        throw new Error(t("errors.networkFailed"))
      }

      // Handle HTTP errors
      if (!response.ok) {
        let errorData
        try {
          const contentType = response.headers.get('content-type')
          if (contentType && contentType.includes('application/json')) {
            errorData = await response.json()
          } else {
            const htmlText = await response.text()
            console.error('❌ Received HTML instead of JSON:', htmlText.substring(0, 200))
            throw new Error(t("errors.unexpectedResponse"))
          }
        } catch (parseError) {
          console.error('❌ Error parsing error response:', parseError)
          throw new Error(t("errors.serverErrorSupport", { status: String(response.status) }))
        }

        // Handle specific error codes
        if (errorData.code === 'AUTH_REQUIRED') {
          throw new Error(t("errors.authRequired"))
        } else if (errorData.code === 'VALIDATION_ERROR') {
          const fieldErrors = errorData.details?.map((d: { field?: string; message?: string }) => `${d.field}: ${d.message}`).join(', ')
          throw new Error(t("errors.correctFields", { details: fieldErrors || "" }))
        } else if (errorData.code === 'USER_NOT_FOUND') {
          throw new Error(t("errors.userNotFound"))
        } else {
          throw new Error(errorData.error || t("errors.serverErrorRetry", { status: String(response.status) }))
        }
      }

      // Parse successful response
      let result
      try {
        result = await response.json()
      } catch (parseError) {
        console.error('❌ Error parsing success response:', parseError)
        throw new Error(t("errors.unexpectedSuccess"))
      }

      if (!result.success) {
        throw new Error(result.error || t("errors.submissionFailed"))
      }

      console.log('✅ Onboarding completed:', result)

      // Clear persisted progress — onboarding is done
      try {
        sessionStorage.removeItem(PROGRESS_STORAGE_KEY)
      } catch {
        // Storage unavailable — nothing to clean up
      }

      // Show success message
      toast.success(t("successToast"))

      // Navigate using Next.js router (NOT window.location)
      // router.refresh() tells Next.js to re-fetch server components with fresh session
      router.push(`/${locale}/collaborate`)
      router.refresh() // This gets fresh session data from Clerk
    } catch (error) {
      console.error("Submission error:", error)
      setValidationError(error instanceof Error ? error.message : t("errors.submitFailed"))
    } finally {
      setIsSubmitting(false)
    }
  }

  // Get current step component
  const CurrentPanel = steps[currentStep].panel

  return (
    <div className={cn(isRTL && "font-arabic")} dir={isRTL ? "rtl" : "ltr"}>
      {/* Main Content */}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit, () => {
            // RHF blocked the submit due to validation — surface it instead of
            // failing silently (the submit button would otherwise appear dead),
            // on the step that needs it.
            setValidationError(validationT("requiredFields"))
            goToFirstError()
          })}
          className="flex-1 flex flex-col"
        >
          <ModernContentArea
            currentStep={currentStep}
            totalSteps={steps.length}
            stepLabels={steps.map((step) => step.label)}
            onNextAction={nextStep}
            onPreviousAction={prevStep}
            onSkipAction={steps[currentStep].isOptional ? skipStep : undefined}
            preview={<OnboardingCardPreview form={form} options={userManagementOptions} />}
            isSubmitting={isSubmitting}
            canGoNext={true}
            canGoPrevious={currentStep > 0}
          >
            {/* Error Alert */}
            {validationError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{validationError}</AlertDescription>
                </Alert>
              </motion.div>
            )}

            {/* The first step opens with a welcome instead of a page of its own. */}
            {currentStep === 0 && (
              <p className="mb-6 rounded-xl bg-ccm-sky/15 px-4 py-3 text-sm text-ccm-midnight">
                <span className="font-semibold">
                  {form.getValues("basicInfo.firstName")
                    ? t("welcomeName", { name: form.getValues("basicInfo.firstName") })
                    : t("welcomeNoName")}
                </span>{" "}
                {t("welcomeLine")}
              </p>
            )}

            {/* Phones have no room beside the questions: the card shows here, before finishing. */}
            {currentStep === steps.length - 1 && (
              <div className="mb-8 lg:hidden">
                <OnboardingCardPreview form={form} options={userManagementOptions} />
              </div>
            )}

            {/* Current Step Content */}
            <CurrentPanel
              form={form}
              content={sanityContent}
              isSubmitting={isSubmitting}
              workTypes={userManagementOptions?.workTypes || []}
              expertiseAreas={userManagementOptions?.expertiseAreas || []}
              communities={userManagementOptions?.communities || []}
              aboutYou={aboutYou}
              prompts={prompts}
              {...(userManagementOptions && { userManagementOptions })}
            />
          </ModernContentArea>
        </form>
      </Form>

    </div>
  )
}
