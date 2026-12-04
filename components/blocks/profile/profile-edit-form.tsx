"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import { useRouter } from "next/navigation"
import { useTranslations, useLocale } from 'next-intl'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useFieldArray } from "react-hook-form"
import * as z from "zod"
import { useUserProfile } from "@/hooks/use-user-profile"
import type { SupportedLocale } from "@/types/prisma"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ProfilePromptsEditor, type PromptAnswer } from "@/components/profile/profile-prompts-editor"
import { useProfileDraft } from "@/components/blocks/profile/use-profile-draft"
import { DraftBar, RestoredDraftNotice } from "@/components/blocks/profile/draft-bar"
import type { DraftField } from "@/lib/profile/draft"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import { Loader2, Shield, CheckCircle, XCircle, ExternalLink, Plus, Edit, Trash2, Calendar, Linkedin } from "lucide-react"
import { cn } from "@/lib/utils"

import ProfilePictureUpload from "@/components/blocks/profile/profile-picture-upload"
import { CommunitySelector, type Community as SelectorCommunity } from "@/components/profile/community-selector"
import { LIMITS } from "@/lib/validation/limits";
import { CharCounter } from "@/components/ui/char-counter"
import { useCollaboration } from "@/hooks/use-collaboration"
import { ChoiceChips } from "@/components/profile/choice-chips"
import { profileUpdateFromForm } from "@/lib/profile/edit-payload"
import { orcidIdSchema, parseOrcidId } from "@/lib/integrations/orcid-id"
import type { AboutYouOption } from "@/lib/onboarding/about-you-options"

/** The hub's four languages, each in its own words; members can add any other. */
const SPOKEN_LANGUAGES = [
    { value: "en", label: "English" },
    { value: "es", label: "Español" },
    { value: "fr", label: "Français" },
    { value: "ar", label: "العربية" },
]

/** Where the dashboard's "next step" links land: the anchor → the tab it sits in. */
const ANCHOR_TAB: Record<string, string> = { photo: "basic", headline: "basic", bio: "basic", "about-you": "collaboration", work: "work" }

// Localized validation messages (resolved from t() inside the component so the
// Zod errors show in the user's language — the proven newsletter pattern).
interface SchemaMessages {
    firstNameRequired: string
    lastNameRequired: string
    usernameMin: string
    usernamePattern: string
    bioMax: string
    workTypesMin: string
    expertiseAreasMin: string
    workBioMax: string
    urlInvalid: string
    workTitleRequired: string
    workDescriptionRequired: string
    workStartDateRequired: string
    headlineMax: string
    keepUnder600: string
    keepUnder1000: string
    firstNameMax: string
    lastNameMax: string
    usernameMax: string
    socialPlatformRequired: string
    socialUrlInvalid: string
    pronounsMax: string
    orcidMax: string
    orcidFormat: string
    orcidChecksum: string
    workTitleMax: string
    workDescriptionMax: string
}

export const makeProfileSchema = (m: SchemaMessages) => z.object({
    // Clerk-managed fields (update Clerk directly)
    firstName: z.string().min(1, m.firstNameRequired).max(LIMITS.profile.firstName, m.firstNameMax),
    lastName: z.string().min(1, m.lastNameRequired).max(LIMITS.profile.lastName, m.lastNameMax),
    username: z.string().min(3, m.usernameMin).max(LIMITS.profile.username, m.usernameMax)
        .regex(/^[a-zA-Z0-9_]+$/, m.usernamePattern),

    // Profile image
    image: z.string().optional(),

    // App-managed profile fields
    bio: z.string().max(LIMITS.profile.bio, m.bioMax).optional(),
    // Null when a member skipped it at onboarding — that must not block a save.
    ageGroup: z.enum(["UNDER_18", "ABOVE_18"]).nullable().optional(),
    country: z.string().optional(),
    city: z.string().optional(),
    workTypes: z.array(z.enum([
        "RESEARCH",
        "POLICY",
        "LIVED_EXPERIENCE_EXPERT",
        "NGO",
        "COMMUNITY_ORGANIZATION",
        "EDUCATION_TEACHING"
    ])).min(1, m.workTypesMin),
    expertiseAreas: z.array(z.enum([
        "CLIMATE_CHANGE",
        "MENTAL_HEALTH",
        "HEALTH",
        "EDUCATION",
        "SOCIAL_JUSTICE"
    ])).min(1, m.expertiseAreasMin),
    organization: z.string().optional(),
    position: z.string().optional(),
    workBio: z.string().max(LIMITS.profile.workBio, m.workBioMax).optional(),
    personalWebsite: z.string().url(m.urlInvalid).optional().or(z.literal("")),
    linkedinProfile: z.string().optional(),
    otherSocialLinks: z.array(z.object({
        platform: z.string().min(1, m.socialPlatformRequired),
        url: z.string().url(m.socialUrlInvalid)
    })).optional(),

    // Recent Work
    recentWork: z.array(z.object({
        id: z.string().optional(),
        title: z.string().min(1, m.workTitleRequired).max(LIMITS.recentWork.title, m.workTitleMax),
        description: z.string().min(1, m.workDescriptionRequired).max(LIMITS.recentWork.description, m.workDescriptionMax),
        link: z.string().url(m.urlInvalid).optional().or(z.literal("")),
        startDate: z.string().min(1, m.workStartDateRequired),
        endDate: z.string().optional(),
        isOngoing: z.boolean().optional()
    })).optional().default([]),

    // Community memberships
    communityIds: z.array(z.string()).optional().default([]),

    // Domain-rich fields (K4)
    headline: z.string().max(LIMITS.profile.headline, m.headlineMax).optional().or(z.literal("")),
    pronouns: z.string().max(LIMITS.profile.pronouns, m.pronounsMax).optional().or(z.literal("")),
    languages: z.array(z.string().max(LIMITS.profile.language)).optional().default([]),
    motivation: z.string().max(LIMITS.profile.motivation, m.keepUnder600).optional().or(z.literal("")),
    focusTopics: z.array(z.string()).optional().default([]),
    openToCollaboration: z.boolean().optional().default(false),
    lookingFor: z.array(z.string()).optional().default([]),
    collaborationInterests: z.string().max(LIMITS.profile.collaborationInterests, m.keepUnder600).optional().or(z.literal("")),
    livedExperienceStatement: z.string().max(LIMITS.profile.livedExperienceStatement, m.keepUnder1000).optional().or(z.literal("")),
    showLivedExperience: z.boolean().optional().default(false),
    orcidId: orcidIdSchema({ tooLong: m.orcidMax, format: m.orcidFormat, checksum: m.orcidChecksum }).optional(),

    // Privacy Controls
    isSearchable: z.boolean().default(true),
    profileVisibility: z.enum(["PUBLIC", "MEMBERS", "PRIVATE"]).default("MEMBERS"),
    showEmail: z.boolean().default(false),
    showPhoneNumber: z.boolean().default(false),
    showWorkDetails: z.boolean().default(true),
    showSocialLinks: z.boolean().default(true),
    showLocation: z.boolean().default(true),

    // Prompt answers: part of the draft, written to /api/profile/prompts on save.
    promptAnswers: z.array(z.object({ promptId: z.string(), answer: z.string().max(LIMITS.profile.promptAnswer) })).optional().default([]),
}).transform((data) => {
    // Transform null values to undefined (shape is unchanged — same keys/values)
    return Object.fromEntries(
        Object.entries(data).map(([key, value]) => [key, value === null ? undefined : value])
    ) as typeof data
})

type ProfileSchema = ReturnType<typeof makeProfileSchema>
type ProfileFormInput = z.input<ProfileSchema>
type ProfileFormValues = z.infer<ProfileSchema>

const TAB_VALUES = ["basic", "collaboration", "work", "communities", "recentWork", "social", "privacy"] as const

interface ProfileEditFormProps {
    /** Which tab opens first; unknown values fall back to "basic". */
    initialTab?: string
    /** The team's "Looking for" and "Focus areas" choices (Settings → Onboarding → About you). */
    aboutYouOptions?: { lookingFor: AboutYouOption[]; focusTopics: AboutYouOption[] }
    initialData?: Partial<ProfileFormValues> & {
        // Read-only Clerk data for display
        email?: string | null
        phoneNumber?: string | null
        phoneVerified?: Date | null
        emailVerified?: Date | null
    }
    onSubmitAction?: (data: ProfileFormValues) => Promise<void>
    // Sanity-sourced data with fallback support
    userManagementOptions?: {
        workTypes: Array<{
            _id: string
            key: string
            label: string
            description?: string
        }>
        expertiseAreas: Array<{
            _id: string
            key: string
            label: string
            description?: string
        }>
    }
    availableCommunitiesData?: Array<{
        id: string
        slug: string
        name: {
            en: string
            es?: string
            fr?: string
            ar?: string
        }
        regionalName: string
    }>
    onImageChangeAction?: () => Promise<void>
}

export default function ProfileEditForm(props: ProfileEditFormProps = {}) {
    const { initialData, onSubmitAction, userManagementOptions, availableCommunitiesData, onImageChangeAction } = props
    const t = useTranslations('profile.edit')
    const tCommunities = useTranslations('profile.communities')
    const tRecentWork = useTranslations('profile.recentWork')
    const tPrompts = useTranslations('profile.prompts')
    const collaboration = useCollaboration()
    // The same words as onboarding's About you step, so the two read alike.
    const tAbout = useTranslations('onboarding.steps.basicInfo')
    const tSteps = useTranslations('onboarding.steps')
    const [activeTab, setActiveTab] = useState<string>(
        (TAB_VALUES as readonly string[]).includes(props.initialTab ?? "") ? props.initialTab! : "basic"
    )
    const locale = useLocale() as SupportedLocale
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [communities, setCommunities] = useState<SelectorCommunity[]>([])
    const [editingWorkIndex, setEditingWorkIndex] = useState<number | null>(null)
    const [workFormData, setWorkFormData] = useState({
        title: "",
        description: "",
        link: "",
        isOngoing: false,
        startDate: "",
        endDate: ""
    })

    // Use the new TypeScript hook with i18n support
    const { user, communities: availableCommunities, recentWork: existingRecentWork, loading, error, updating, updateProfile, isRTL } = useUserProfile()
    // Edits autosave to a private draft; "Save and view profile" publishes them.
    const draft = useProfileDraft()
    // The member's live prompt answers (null while loading). They join the form
    // so they draft and publish with everything else.
    const [livePrompts, setLivePrompts] = useState<PromptAnswer[] | null>(null)
    useEffect(() => {
        let active = true
        fetch("/api/profile/prompts", { cache: "no-store" })
            .then((r) => (r.ok ? r.json() : { answers: [] }))
            .catch(() => ({ answers: [] }))
            .then((body: { answers?: PromptAnswer[] }) => {
                if (active) setLivePrompts((body.answers || []).map((a) => ({ promptId: a.promptId, answer: a.answer })))
            })
        return () => {
            active = false
        }
    }, [])
    // A link like /dashboard/profile/edit#headline (the dashboard's next step)
    // opens the tab that holds it and scrolls there once the form has loaded.
    useEffect(() => {
        if (loading) return
        const anchor = window.location.hash.slice(1)
        const tab = ANCHOR_TAB[anchor]
        if (!tab) return
        setActiveTab(tab)
        requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }))
    }, [loading])

    // Schema built inside the component so validation messages localize
    // (newsletter/case-study Zod-closure pattern).
    const profileSchema = useMemo(() => makeProfileSchema({
        firstNameRequired: t('validation.firstNameRequired'),
        lastNameRequired: t('validation.lastNameRequired'),
        usernameMin: t('validation.usernameMin'),
        usernamePattern: t('validation.usernamePattern'),
        bioMax: t('validation.bioMax'),
        workTypesMin: t('validation.workTypesMin'),
        expertiseAreasMin: t('validation.expertiseAreasMin'),
        workBioMax: t('validation.workBioMax'),
        urlInvalid: t('validation.urlInvalid'),
        workTitleRequired: t('validation.workTitleRequired'),
        workDescriptionRequired: t('validation.workDescriptionRequired'),
        workStartDateRequired: t('validation.workStartDateRequired'),
        headlineMax: t('validation.headlineMax'),
        keepUnder600: t('validation.keepUnder600'),
        keepUnder1000: t('validation.keepUnder1000'),
        firstNameMax: t('validation.firstNameMax'),
        lastNameMax: t('validation.lastNameMax'),
        usernameMax: t('validation.usernameMax'),
        socialPlatformRequired: t('validation.socialPlatformRequired'),
        socialUrlInvalid: t('validation.socialUrlInvalid'),
        pronounsMax: t('validation.pronounsMax'),
        orcidMax: t('validation.orcidMax'),
        orcidFormat: t('validation.orcidFormat'),
        orcidChecksum: t('validation.orcidChecksum'),
        workTitleMax: t('validation.workTitleMax'),
        workDescriptionMax: t('validation.workDescriptionMax'),
    }), [t])

    const form = useForm<ProfileFormInput, unknown, ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        mode: 'onChange',
        defaultValues: {
            firstName: user?.firstName || initialData?.firstName || "",
            lastName: user?.lastName || initialData?.lastName || "",
            username: user?.username || initialData?.username || "",
            image: user?.image || initialData?.image || "",
            bio: user?.bio || initialData?.bio || "",
            ageGroup: (user?.ageGroup || initialData?.ageGroup) as ProfileFormInput["ageGroup"],
            country: user?.country || initialData?.country || "",
            city: user?.city || initialData?.city || "",
            workTypes: user?.workTypes || initialData?.workTypes || [],
            expertiseAreas: user?.expertiseAreas || initialData?.expertiseAreas || [],
            organization: user?.organization || initialData?.organization || "",
            position: user?.position || initialData?.position || "",
            workBio: user?.workBio || initialData?.workBio || "",
            personalWebsite: user?.personalWebsite || initialData?.personalWebsite || "",
            linkedinProfile: user?.linkedinProfile || initialData?.linkedinProfile || "",
            otherSocialLinks: (user?.otherSocialLinks || initialData?.otherSocialLinks || []) as ProfileFormInput["otherSocialLinks"],
            recentWork: [], // Will be populated by API fetch
            communityIds: [], // Will be populated by API fetch
            // Domain-rich fields (K4)
            headline: user?.headline || "",
            pronouns: user?.pronouns || "",
            languages: user?.languages || [],
            motivation: user?.motivation || "",
            focusTopics: user?.focusTopics || [],
            openToCollaboration: user?.openToCollaboration ?? false,
            lookingFor: user?.lookingFor || [],
            collaborationInterests: user?.collaborationInterests || "",
            livedExperienceStatement: user?.livedExperienceStatement || "",
            showLivedExperience: user?.showLivedExperience ?? false,
            orcidId: user?.orcidId || "",
            // Privacy Controls
            isSearchable: user?.isSearchable ?? initialData?.isSearchable ?? true,
            profileVisibility: user?.profileVisibility || initialData?.profileVisibility || "MEMBERS",
            showEmail: user?.showEmail ?? initialData?.showEmail ?? false,
            showPhoneNumber: user?.showPhoneNumber ?? initialData?.showPhoneNumber ?? false,
            showWorkDetails: user?.showWorkDetails ?? initialData?.showWorkDetails ?? true,
            showSocialLinks: user?.showSocialLinks ?? initialData?.showSocialLinks ?? true,
            showLocation: user?.showLocation ?? initialData?.showLocation ?? true,
            promptAnswers: [],
        }
    })

    // useFieldArray for recent work
    const { fields: workFields, append: appendWork, update: updateWork, remove: removeWork } = useFieldArray({
        control: form.control,
        name: "recentWork"
    })

    // Fill the form once: the live profile first, then the member's saved
    // draft laid over it (those fields come back marked as unsaved changes).
    // Only once, so a later refresh of `user` can never wipe what they typed.
    const hydrated = useRef(false)
    const liveValuesRef = useRef<ProfileFormInput | null>(null)
    const [restoredDraft, setRestoredDraft] = useState<{ at: Date } | null>(null)
    const { start: startDraft, onChange: draftOnChange } = draft
    useEffect(() => {
        if (hydrated.current || !user || loading || !draft.ready || livePrompts === null) return
        hydrated.current = true
        {
            // Map community memberships to IDs
            // Type assertion: transformToLocalizedUser includes relations via spread
            const userWithRelations = user as typeof user & {
                communityMemberships?: Array<{ communityId: string }>
            }
            const communityIds = userWithRelations.communityMemberships?.map((m) => m.communityId) || []

            // Map recent work to form format
            const recentWorkFormatted = existingRecentWork.map((work) => ({
                id: work.id,
                title: work.title,
                description: work.description || "",
                link: work.link || "",
                startDate: work.startDate ? new Date(work.startDate).toISOString().split('T')[0] : "",
                endDate: work.endDate ? new Date(work.endDate).toISOString().split('T')[0] : "",
                isOngoing: work.isOngoing || false
            }))

            const liveValues: ProfileFormInput = {
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                username: user.username || "",
                image: user.image || "",
                bio: user.bio || "",
                ageGroup: user.ageGroup as ProfileFormInput["ageGroup"],
                country: user.country || "",
                city: user.city || "",
                workTypes: user.workTypes || [],
                expertiseAreas: user.expertiseAreas || [],
                organization: user.organization || "",
                position: user.position || "",
                workBio: user.workBio || "",
                personalWebsite: user.personalWebsite || "",
                linkedinProfile: user.linkedinProfile || "",
                otherSocialLinks: (user.otherSocialLinks || []) as ProfileFormInput["otherSocialLinks"],
                // Use data from hook
                recentWork: recentWorkFormatted,
                communityIds: communityIds,
                // Domain-rich fields (K4)
                headline: userWithRelations.headline || "",
                pronouns: userWithRelations.pronouns || "",
                languages: userWithRelations.languages || [],
                motivation: userWithRelations.motivation || "",
                focusTopics: userWithRelations.focusTopics || [],
                openToCollaboration: userWithRelations.openToCollaboration ?? false,
                lookingFor: userWithRelations.lookingFor || [],
                collaborationInterests: userWithRelations.collaborationInterests || "",
                livedExperienceStatement: userWithRelations.livedExperienceStatement || "",
                showLivedExperience: userWithRelations.showLivedExperience ?? false,
                orcidId: userWithRelations.orcidId || "",
                isSearchable: user.isSearchable ?? true,
                profileVisibility: user.profileVisibility || "MEMBERS",
                showEmail: user.showEmail ?? false,
                showPhoneNumber: user.showPhoneNumber ?? false,
                showWorkDetails: user.showWorkDetails ?? true,
                showSocialLinks: user.showSocialLinks ?? true,
                showLocation: user.showLocation ?? true,
                promptAnswers: livePrompts,
            }
            form.reset(liveValues)
            liveValuesRef.current = liveValues
            const saved = startDraft(liveValues as Record<string, unknown>)
            for (const [name, value] of Object.entries(saved.fields)) {
                form.setValue(name as DraftField, value as never, { shouldDirty: true })
            }
            if (Object.keys(saved.fields).length > 0 && saved.savedAt) setRestoredDraft({ at: saved.savedAt })
        }
    }, [user, loading, existingRecentWork, form, draft.ready, livePrompts, startDraft])

    // Every change after that goes to the draft.
    useEffect(() => {
        const subscription = form.watch((values) => draftOnChange(values as Record<string, unknown>))
        return () => subscription.unsubscribe()
    }, [form, draftOnChange])

    // Set available communities for the selector
    useEffect(() => {
        if (availableCommunities.length > 0) {
            // The hook's community shape matches the selector's (name may be a
            // localized record or plain string) — align the nominal types only.
            setCommunities(availableCommunities as SelectorCommunity[])
        }
    }, [availableCommunities])

    // Handler for community selection changes - now just updates form state
    const handleCommunityChange = (communityIds: string[]) => {
        form.setValue('communityIds', communityIds, { shouldDirty: true })
    }

    // Prefill recent work + organisation/position from the member's ORCID
    // record (OpenAlex filling in behind it). Adds works as recent-work entries
    // for review — never auto-saves; the member trims and submits as normal.
    // Each outcome gets its own words: a wrong iD shows on the field itself.
    const [orcidImporting, setOrcidImporting] = useState(false)
    const ORCID_IMPORT_PER_CLICK = 5
    const handleOrcidImport = async () => {
        const parsed = parseOrcidId(form.getValues('orcidId'))
        if (!parsed.ok) {
            const key = parsed.reason === 'empty' ? 'orcidImport.needId' : parsed.reason === 'checksum' ? 'validation.orcidChecksum' : 'validation.orcidFormat'
            form.setError('orcidId', { message: t(key) }, { shouldFocus: true })
            return
        }
        // Show (and save) the iD the one clean way, whatever shape was pasted.
        if (form.getValues('orcidId') !== parsed.id) form.setValue('orcidId', parsed.id, { shouldDirty: true, shouldValidate: true })
        setOrcidImporting(true)
        try {
            const res = await fetch(`/api/profile/import/orcid?orcid=${encodeURIComponent(parsed.id)}`)
            const body = await res.json().catch(() => ({}))
            if (!res.ok) {
                if (body.code === 'not_found') {
                    form.setError('orcidId', { message: t('orcidImport.notFound') }, { shouldFocus: true })
                } else {
                    toast.error(body.code === 'unavailable' ? t('orcidImport.unavailable') : t('orcidImport.failed'))
                }
                return
            }
            const { works, affiliations } = body as {
                works?: { title: string; description: string; link: string | null; year: number | null }[]
                affiliations?: { organization: string; role: string | null }[]
            }
            // The server sends only where they are now, best first.
            if (affiliations?.[0]) {
                if (!form.getValues('organization')) form.setValue('organization', affiliations[0].organization, { shouldDirty: true })
                if (!form.getValues('position') && affiliations[0].role) form.setValue('position', affiliations[0].role, { shouldDirty: true })
            }
            if (!works?.length) {
                toast.info(t('orcidImport.noPublicWorks'))
                return
            }
            // Their own record comes first (server order). Skip what's already
            // listed, and works with no year: a recent-work entry needs a start
            // date, and an undated one would block the save on another tab.
            const existingTitles = new Set((form.getValues('recentWork') || []).map((w) => (w.title || '').trim().toLowerCase()))
            let added = 0
            for (const w of works) {
                if (added >= ORCID_IMPORT_PER_CLICK) break
                const key = (w.title || '').trim().toLowerCase()
                if (!key || !w.year || existingTitles.has(key)) continue
                existingTitles.add(key)
                appendWork({
                    title: w.title.slice(0, LIMITS.recentWork.title),
                    description: (w.description || w.title).slice(0, LIMITS.recentWork.description),
                    link: w.link || '',
                    startDate: `${w.year}-01-01`,
                    endDate: '',
                    isOngoing: false,
                })
                added++
            }
            if (added > 0) {
                toast.success(t('orcidImport.added', { count: added }), {
                    action: { label: t('orcidImport.review'), onClick: () => setActiveTab('recentWork') },
                })
            } else {
                toast.info(t('orcidImport.none'))
            }
        } catch {
            // Network gone mid-request (offline, blocked): nothing reached ORCID's answer.
            toast.error(t('orcidImport.failed'))
        } finally {
            setOrcidImporting(false)
        }
    }

    // Prefill headline (and avatar if empty) from the user's LinkedIn connection
    // via Clerk — the user reviews before saving, never a silent overwrite.
    const [linkedinImporting, setLinkedinImporting] = useState(false)
    const handleLinkedInImport = async () => {
        setLinkedinImporting(true)
        try {
            const res = await fetch('/api/profile/import/linkedin')
            if (!res.ok) return
            const json = await res.json()
            if (!json.connected || !json.data) return
            if (json.data.headline) {
                form.setValue('headline', json.data.headline, { shouldDirty: true })
            }
            if (json.data.imageUrl && !form.getValues('image')) {
                form.setValue('image', json.data.imageUrl, { shouldDirty: true })
            }
        } finally {
            setLinkedinImporting(false)
        }
    }

    // Recent work form handlers
    const resetWorkForm = () => {
        setWorkFormData({
            title: "",
            description: "",
            link: "",
            isOngoing: false,
            startDate: "",
            endDate: ""
        })
        setEditingWorkIndex(null)
    }

    const handleEditWork = (index: number) => {
        // Type-only view: the field-array item carries exactly the work-form fields.
        const item = workFields[index] as typeof workFormData
        setWorkFormData({
            title: item.title,
            description: item.description,
            link: item.link || "",
            isOngoing: item.isOngoing,
            startDate: item.startDate,
            endDate: item.endDate || ""
        })
        setEditingWorkIndex(index)
    }

    const handleSaveWork = () => {
        if (!workFormData.title || !workFormData.description || !workFormData.startDate) {
            return
        }

        const workItem = {
            title: workFormData.title,
            description: workFormData.description,
            link: workFormData.link,
            isOngoing: workFormData.isOngoing,
            startDate: workFormData.startDate,
            endDate: workFormData.isOngoing ? "" : workFormData.endDate
        }

        if (editingWorkIndex !== null) {
            // Keep the row's own id (the field array's `id` is a render key), so
            // the save updates it in place and keeps its pinned/hidden choice.
            updateWork(editingWorkIndex, { ...workItem, id: form.getValues(`recentWork.${editingWorkIndex}.id`) })
        } else {
            appendWork(workItem)
        }

        resetWorkForm()
    }

    const formatDate = (dateString: string) => {
        try {
            // Locale-aware month + year (e.g. "Mar 2024" / "مارس ٢٠٢٤")
            return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(new Date(dateString))
        } catch {
            return dateString
        }
    }

    const isWorkFormValid = workFormData.title && workFormData.description && workFormData.startDate &&
        (workFormData.isOngoing || workFormData.endDate)

    // Use Sanity data if available, otherwise fallback to hardcoded translations
    const workTypeOptions = userManagementOptions?.workTypes && userManagementOptions.workTypes.length > 0
        ? userManagementOptions.workTypes.map(wt => ({
            value: wt.key,
            label: wt.label,
            description: wt.description
          }))
        : [
            { value: "RESEARCH", label: t('workTypes.research') },
            { value: "POLICY", label: t('workTypes.policy') },
            { value: "LIVED_EXPERIENCE_EXPERT", label: t('workTypes.livedExperience') },
            { value: "NGO", label: t('workTypes.ngo') },
            { value: "COMMUNITY_ORGANIZATION", label: t('workTypes.communityOrg') },
            { value: "EDUCATION_TEACHING", label: t('workTypes.education') }
          ]

    const expertiseOptions = userManagementOptions?.expertiseAreas && userManagementOptions.expertiseAreas.length > 0
        ? userManagementOptions.expertiseAreas.map(ea => ({
            value: ea.key,
            label: ea.label,
            description: ea.description
          }))
        : [
            { value: "CLIMATE_CHANGE", label: t('expertise.climate') },
            { value: "MENTAL_HEALTH", label: t('expertise.mentalHealth') },
            { value: "HEALTH", label: t('expertise.health') },
            { value: "EDUCATION", label: t('expertise.education') },
            { value: "SOCIAL_JUSTICE", label: t('expertise.socialJustice') }
          ]

    // Log data source for debugging
    console.log('[ProfileEditForm] Work types source:', userManagementOptions?.workTypes?.length ? 'sanity' : 'fallback')
    console.log('[ProfileEditForm] Expertise areas source:', userManagementOptions?.expertiseAreas?.length ? 'sanity' : 'fallback')

    // Which tab each field belongs to — so the tab strip can flag the step that
    // still has a validation error (best-practice stepped-form affordance).
    const FIELD_TAB: Record<string, string> = {
        firstName: 'basic', lastName: 'basic', username: 'basic', bio: 'basic',
        headline: 'basic', pronouns: 'basic', languages: 'basic', ageGroup: 'basic', country: 'basic', city: 'basic',
        motivation: 'collaboration', collaborationInterests: 'collaboration',
        livedExperienceStatement: 'collaboration', focusTopics: 'collaboration', lookingFor: 'collaboration',
        showLivedExperience: 'collaboration', openToCollaboration: 'collaboration', promptAnswers: 'collaboration',
        workTypes: 'work', expertiseAreas: 'work', organization: 'work', position: 'work', workBio: 'work', orcidId: 'work',
        communityIds: 'communities',
        recentWork: 'recentWork',
        personalWebsite: 'social', linkedinProfile: 'social', otherSocialLinks: 'social',
        profileVisibility: 'privacy', isSearchable: 'privacy', showEmail: 'privacy',
        showWorkDetails: 'privacy', showSocialLinks: 'privacy', showLocation: 'privacy',
    }
    const tabsWithErrors = new Set(
        Object.keys(form.formState.errors).map((f) => FIELD_TAB[f]).filter(Boolean)
    )
    // Red: something to fix there. Blue: changes there that aren't on the profile yet.
    const tabsWithChanges = new Set(draft.changedKeys.map((f) => FIELD_TAB[f]).filter(Boolean))
    const TabErrorDot = ({ tab }: { tab: string }) =>
        tabsWithErrors.has(tab) ? (
            <span className="ms-1.5 inline-block size-1.5 rounded-full bg-destructive" aria-hidden="true" />
        ) : tabsWithChanges.has(tab) ? (
            <>
                <span className="ms-1.5 inline-block size-1.5 rounded-full bg-ccm-sea" aria-hidden="true" />
                <span className="sr-only">{t('draft.tabChanged')}</span>
            </>
        ) : null

    // "Save and view profile": the draft goes live, then the profile opens.
    // Prompt answers first: if they fail, nothing has changed yet. The profile
    // save then clears the draft on the server in the same request.
    async function handleSubmit(values: ProfileFormValues) {
        setIsSubmitting(true)
        await draft.pause()
        let published = false
        try {
            if (onSubmitAction) {
                await onSubmitAction(values)
            } else {
                if (draft.changedKeys.includes('promptAnswers')) {
                    const answers = (values.promptAnswers ?? [])
                        .map((a) => ({ promptId: a.promptId, answer: a.answer.trim() }))
                        .filter((a) => a.answer)
                    const res = await fetch('/api/profile/prompts', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ answers }),
                    }).catch(() => null)
                    if (!res?.ok) {
                        toast.error(t('saveError'))
                        return
                    }
                }
                // Every field, so a save never erases what the form didn't touch (lib/profile/edit-payload.ts).
                const result = await updateProfile(profileUpdateFromForm(values as Parameters<typeof profileUpdateFromForm>[0]))
                if (!result.ok) {
                    if (result.error === 'Username already taken') {
                        setActiveTab('basic')
                        form.setError('username', { message: t('validation.usernameTaken') }, { shouldFocus: true })
                    } else {
                        toast.error(t('saveError'))
                    }
                    return
                }
            }
            published = true
            draft.published(form.getValues() as Record<string, unknown>)
            toast.success(t('draft.published'))
            router.push(`/${locale}/profiles/${values.username}`)
        } catch (error) {
            console.error('Profile submission error:', error)
            toast.error(t('saveError'))
        } finally {
            if (!published) draft.resume()
            setIsSubmitting(false)
        }
    }

    // Pressing save with something still to fix: open the first tab that needs it.
    function handleInvalid(errors: Record<string, unknown>) {
        const tab = TAB_VALUES.find((value) => Object.keys(errors).some((f) => FIELD_TAB[f] === value))
        if (tab) setActiveTab(tab)
        toast.error(t('draft.fixFirst'))
    }

    // Discard: back to the live profile, with an Undo while the toast is up.
    const [discarding, setDiscarding] = useState(false)
    async function handleDiscard() {
        const keys = draft.changedKeys
        const before = form.getValues() as Record<string, unknown>
        setDiscarding(true)
        const ok = await draft.discard()
        setDiscarding(false)
        if (!ok) {
            toast.error(t('draft.discardFailed'))
            return
        }
        const live = liveValuesRef.current
        if (live) form.reset(live)
        setRestoredDraft(null)
        setEditingWorkIndex(null)
        toast(t('draft.discarded'), {
            action: {
                label: t('draft.undo'),
                onClick: () => {
                    for (const key of keys) form.setValue(key, before[key] as never, { shouldDirty: true })
                },
            },
        })
    }

    // Show loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    // The profile couldn't be loaded (a failed save is a toast, not this).
    if (error && !user) {
        return (
            <div className="flex items-center justify-center py-8">
                <div className="text-center">
                    <XCircle className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">{error}</p>
                </div>
            </div>
        )
    }

    return (
        <div className={`${isRTL ? 'rtl' : 'ltr'} text-start`} dir={isRTL ? 'rtl' : 'ltr'}>
            <Form {...form}>
                {/* noValidate: the browser's own check stopped the save without a word
                    when a bad link sat on a hidden tab; the schema reports it instead. */}
                <form noValidate onSubmit={form.handleSubmit(handleSubmit, handleInvalid)} className="space-y-8">
                {restoredDraft && draft.changedKeys.length > 0 && (
                    <RestoredDraftNotice at={restoredDraft.at} locale={locale} onDiscard={handleDiscard} discarding={discarding} />
                )}
                {/* Profile Picture — shared identity header above the tabs */}
                <div id="photo" className="scroll-mt-20">
                <ProfilePictureUpload
                    firstName={form.watch("firstName")}
                    lastName={form.watch("lastName")}
                    onImageChangeAction={onImageChangeAction}
                />
                </div>

                <Tabs
                    value={activeTab}
                    onValueChange={setActiveTab}
                    className="w-full"
                >
                    <TabsList className="flex w-full flex-wrap h-auto justify-start gap-1">
                        <TabsTrigger value="basic">{t('tabs.basic')}<TabErrorDot tab="basic" /></TabsTrigger>
                        <TabsTrigger value="collaboration">{t('tabs.collaboration')}<TabErrorDot tab="collaboration" /></TabsTrigger>
                        <TabsTrigger value="work">{t('tabs.work')}<TabErrorDot tab="work" /></TabsTrigger>
                        <TabsTrigger value="communities">{t('tabs.communities')}<TabErrorDot tab="communities" /></TabsTrigger>
                        <TabsTrigger value="recentWork">{t('tabs.recentWork')}<TabErrorDot tab="recentWork" /></TabsTrigger>
                        <TabsTrigger value="social">{t('tabs.social')}<TabErrorDot tab="social" /></TabsTrigger>
                        <TabsTrigger value="privacy">{t('tabs.privacy')}<TabErrorDot tab="privacy" /></TabsTrigger>
                    </TabsList>

                    {/* ── Basic ── */}
                    <TabsContent value="basic" forceMount className="space-y-8 data-[state=inactive]:hidden mt-6">
                {/* Clerk-managed Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <ExternalLink className="h-4 w-4" />
                            {t('clerkInfo.title')}
                        </CardTitle>
                        <CardDescription>
                            {t('clerkInfo.description')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Email Display */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">{t('email')}</label>
                            <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                                <span className="text-sm"><bdi>{user?.email || initialData?.email || t('noEmail')}</bdi></span>
                                {(user?.emailVerified || initialData?.emailVerified) && (
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                )}
                                {(user?.email || initialData?.email) && !(user?.emailVerified || initialData?.emailVerified) && (
                                    <XCircle className="h-4 w-4 text-yellow-500" />
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t('clerkInfo.emailNote')}
                            </p>
                        </div>

                        {/* Phone Display */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium">{t('phoneNumber')}</label>
                            <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                                <span className="text-sm"><bdi>{user?.phoneNumber || initialData?.phoneNumber || t('noPhone')}</bdi></span>
                                {(user?.phoneVerified || initialData?.phoneVerified) && (
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                )}
                                {(user?.phoneNumber || initialData?.phoneNumber) && !(user?.phoneVerified || initialData?.phoneVerified) && (
                                    <XCircle className="h-4 w-4 text-yellow-500" />
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t('clerkInfo.phoneNote')}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Basic Information */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t('basicInfo.title')}</CardTitle>
                        <CardDescription>{t('basicInfo.description')}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="firstName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('firstName')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="lastName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('lastName')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('username')}</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormDescription>{t('usernameHint')}</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div id="headline" className="grid scroll-mt-20 grid-cols-1 @content-sm/page:grid-cols-[1fr_auto] gap-4">
                            <FormField
                                control={form.control}
                                name="headline"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('headline.label')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} value={field.value || ""} placeholder={t('headline.placeholder')} maxLength={LIMITS.profile.headline} />
                                        </FormControl>
                                            <CharCounter value={field.value} max={LIMITS.profile.headline} />
                                        <FormDescription>{t('headline.help')}</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="pronouns"
                                render={({ field }) => (
                                    <FormItem className="@content-sm/page:w-32">
                                        <FormLabel>{t('pronouns.label')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} value={field.value || ""} placeholder={t('pronouns.placeholder')} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Prefill headline (+ avatar) from LinkedIn via Clerk */}
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleLinkedInImport}
                            disabled={linkedinImporting}
                            className="gap-2"
                        >
                            <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                            {linkedinImporting ? t('headline.importing') : t('headline.importLinkedIn')}
                        </Button>

                        <FormField
                            control={form.control}
                            name="languages"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{tAbout('languages')}</FormLabel>
                                    <FormDescription>{tAbout('languagesHint')}</FormDescription>
                                    <ChoiceChips
                                        label={tAbout('languages')}
                                        options={SPOKEN_LANGUAGES}
                                        value={field.value ?? []}
                                        onChange={field.onChange}
                                        max={10}
                                        other={{ placeholder: tAbout('languagesOther'), addLabel: tAbout('languagesAdd'), maxLength: LIMITS.profile.language }}
                                    />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="bio"
                            render={({ field }) => (
                                <FormItem id="bio" className="scroll-mt-20">
                                    <FormLabel>{t('bio')}</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} rows={4} maxLength={LIMITS.profile.bio} />
                                    </FormControl>
                                    <CharCounter value={field.value} max={LIMITS.profile.bio} />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="ageGroup"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('ageGroup')}</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('selectAge')} />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="UNDER_18">{t('under18')}</SelectItem>
                                            <SelectItem value="ABOVE_18">{t('above18')}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="country"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('country')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="city"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('city')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </CardContent>
                </Card>

                    </TabsContent>

                    {/* ── Collaboration ── */}
                    <TabsContent value="collaboration" forceMount className="space-y-8 data-[state=inactive]:hidden mt-6">
                {/* Motivation & collaboration (K4) */}
                <Card id="about-you" className="scroll-mt-20">
                    <CardHeader>
                        <CardTitle>{t('collab.title')}</CardTitle>
                        <CardDescription>{t('collab.description')}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="motivation"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('collab.motivation.label')}</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} value={field.value || ""} rows={3} placeholder={t('collab.motivation.placeholder')} />
                                    </FormControl>
                                    <FormDescription>{t('collab.motivation.help')}</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {props.aboutYouOptions && (
                            <>
                                <FormField
                                    control={form.control}
                                    name="lookingFor"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{tSteps('aboutYou.lookingFor')}</FormLabel>
                                            <FormDescription>{tSteps('aboutYou.lookingForHint', { max: 5 })}</FormDescription>
                                            <ChoiceChips label={tSteps('aboutYou.lookingFor')} options={props.aboutYouOptions!.lookingFor} value={field.value ?? []} onChange={field.onChange} max={5} />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="focusTopics"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{tSteps('aboutYou.focusTopics')}</FormLabel>
                                            <FormDescription>{tSteps('aboutYou.focusTopicsHint', { max: 5 })}</FormDescription>
                                            <ChoiceChips label={tSteps('aboutYou.focusTopics')} options={props.aboutYouOptions!.focusTopics} value={field.value ?? []} onChange={field.onChange} max={5} />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </>
                        )}

                        {/* Only while the team has "Open to collaborate" on (Settings → Collaboration);
                            hidden, the member's saved answer is kept as it is. */}
                        {collaboration.people && (
                        <>
                        <FormField
                            control={form.control}
                            name="openToCollaboration"
                            render={({ field }) => (
                                <FormItem className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5 pe-4">
                                        <FormLabel>{t('collab.openToCollaboration.label')}</FormLabel>
                                        <FormDescription>{t('collab.openToCollaboration.help')}</FormDescription>
                                    </div>
                                    <FormControl>
                                        <Switch checked={!!field.value} onCheckedChange={field.onChange} />
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        {form.watch("openToCollaboration") && (
                            <FormField
                                control={form.control}
                                name="collaborationInterests"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('collab.interests.label')}</FormLabel>
                                        <FormControl>
                                            <Textarea {...field} value={field.value || ""} rows={3} placeholder={t('collab.interests.placeholder')} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}
                        </>
                        )}

                        {/* Lived experience — sensitive, opt-in to show publicly */}
                        <FormField
                            control={form.control}
                            name="livedExperienceStatement"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('collab.livedExperience.label')}</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} value={field.value || ""} rows={3} placeholder={t('collab.livedExperience.placeholder')} />
                                    </FormControl>
                                    <FormDescription>{t('collab.livedExperience.help')}</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {form.watch("livedExperienceStatement") && (
                            <FormField
                                control={form.control}
                                name="showLivedExperience"
                                render={({ field }) => (
                                    <FormItem className="flex items-center justify-between rounded-lg border border-[var(--color-ccm-sky)] bg-[var(--color-ccm-sky)]/10 p-4">
                                        <div className="space-y-0.5 pe-4">
                                            <FormLabel>{t('collab.showLivedExperience.label')}</FormLabel>
                                            <FormDescription>{t('collab.showLivedExperience.help')}</FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch checked={!!field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        )}
                    </CardContent>
                </Card>

                {/* Profile prompts (K5): drafted with the rest, saved to their own API */}
                <Card>
                    <CardHeader>
                        <CardTitle>{tPrompts('title')}</CardTitle>
                        <CardDescription>{tPrompts('description')}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <FormField
                            control={form.control}
                            name="promptAnswers"
                            render={({ field }) => (
                                <ProfilePromptsEditor value={field.value ?? []} onChange={field.onChange} />
                            )}
                        />
                    </CardContent>
                </Card>

                    </TabsContent>

                    {/* ── Work ── */}
                    <TabsContent value="work" forceMount className="space-y-8 data-[state=inactive]:hidden mt-6">
                {/* Work Information */}
                <Card id="work" className="scroll-mt-20">
                    <CardHeader>
                        <CardTitle>{t('workInfo.title')}</CardTitle>
                        <CardDescription>{t('workInfo.description')}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="workTypes"
                            render={() => (
                                <FormItem>
                                    <div className="mb-4">
                                        <FormLabel>{t('workTypes.label')}</FormLabel>
                                        <FormDescription>{t('workTypes.description')}</FormDescription>
                                    </div>
                                    <div className="space-y-2">
                                        {workTypeOptions.map((option) => (
                                            <FormField
                                                key={option.value}
                                                control={form.control}
                                                name="workTypes"
                                                render={({ field }) => {
                                                    return (
                                                        <FormItem
                                                            key={option.value}
                                                            className="flex flex-row items-start space-x-3 space-y-0"
                                                        >
                                                            <FormControl>
                                                                <Checkbox
                                                                    checked={field.value?.includes(option.value as ProfileFormValues["workTypes"][number])}
                                                                    onCheckedChange={(checked) => {
                                                                        return checked
                                                                            ? field.onChange([...field.value, option.value])
                                                                            : field.onChange(
                                                                                field.value?.filter(
                                                                                    (value) => value !== option.value
                                                                                )
                                                                            )
                                                                    }}
                                                                />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">
                                                                {option.label}
                                                            </FormLabel>
                                                        </FormItem>
                                                    )
                                                }}
                                            />
                                        ))}
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="expertiseAreas"
                            render={() => (
                                <FormItem>
                                    <div className="mb-4">
                                        <FormLabel>{t('expertise.label')}</FormLabel>
                                        <FormDescription>{t('expertise.description')}</FormDescription>
                                    </div>
                                    <div className="space-y-2">
                                        {expertiseOptions.map((option) => (
                                            <FormField
                                                key={option.value}
                                                control={form.control}
                                                name="expertiseAreas"
                                                render={({ field }) => {
                                                    return (
                                                        <FormItem
                                                            key={option.value}
                                                            className="flex flex-row items-start space-x-3 space-y-0"
                                                        >
                                                            <FormControl>
                                                                <Checkbox
                                                                    checked={field.value?.includes(option.value as ProfileFormValues["expertiseAreas"][number])}
                                                                    onCheckedChange={(checked) => {
                                                                        return checked
                                                                            ? field.onChange([...field.value, option.value])
                                                                            : field.onChange(
                                                                                field.value?.filter(
                                                                                    (value) => value !== option.value
                                                                                )
                                                                            )
                                                                    }}
                                                                />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">
                                                                {option.label}
                                                            </FormLabel>
                                                        </FormItem>
                                                    )
                                                }}
                                            />
                                        ))}
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="organization"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('organization')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="position"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t('position')}</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="workBio"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('workBio')}</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} rows={4} maxLength={LIMITS.profile.workBio} />
                                    </FormControl>
                                    <CharCounter value={field.value} max={LIMITS.profile.workBio} />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* ORCID iD + import (works → recent work, affiliations → org/position) */}
                        <FormField
                            control={form.control}
                            name="orcidId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('orcidImport.label')}</FormLabel>
                                    <div className="flex flex-col @content-sm/page:flex-row gap-2">
                                        <FormControl>
                                            <Input
                                                {...field}
                                                value={field.value || ""}
                                                maxLength={LIMITS.profile.orcidId}
                                                inputMode="text"
                                                autoComplete="off"
                                                spellCheck={false}
                                                dir="ltr"
                                                placeholder="0000-0000-0000-0000"
                                                onBlur={() => {
                                                    field.onBlur()
                                                    // A pasted orcid.org link (or digits without hyphens) settles into the clean iD.
                                                    const parsed = parseOrcidId(field.value)
                                                    if (parsed.ok && parsed.id !== field.value) form.setValue('orcidId', parsed.id, { shouldDirty: true, shouldValidate: true })
                                                }}
                                            />
                                        </FormControl>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={handleOrcidImport}
                                            disabled={orcidImporting}
                                            className="gap-2 shrink-0"
                                        >
                                            {orcidImporting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                                            {orcidImporting ? t('orcidImport.importing') : t('orcidImport.button')}
                                        </Button>
                                    </div>
                                    <FormDescription>{t('orcidImport.help')}</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>

                    </TabsContent>

                    {/* ── Communities ── */}
                    <TabsContent value="communities" forceMount className="space-y-8 data-[state=inactive]:hidden mt-6">
                {/* Regional Communities */}
                <Card>
                    <CardHeader>
                        <CardTitle>{tCommunities('title')}</CardTitle>
                        <CardDescription>
                            {tCommunities('description')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CommunitySelector
                            selectedCommunities={form.watch('communityIds') || []}
                            availableCommunities={communities}
                            onChangeAction={handleCommunityChange}
                            showCard={false}
                            isRTL={isRTL}
                        />
                    </CardContent>
                </Card>

                    </TabsContent>

                    {/* ── Recent work ── */}
                    <TabsContent value="recentWork" forceMount className="space-y-8 data-[state=inactive]:hidden mt-6">
                {/* Recent Work */}
                <Card>
                    <CardHeader>
                        <CardTitle>{tRecentWork('title')}</CardTitle>
                        <CardDescription>{tRecentWork('description')}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Existing Work Items */}
                        {workFields.length > 0 && (
                            <div className="space-y-4">
                                {workFields.map((item, index: number) => (
                                    <Card key={item.id}>
                                        <CardHeader className="pb-3">
                                            <div className={cn("flex items-start justify-between")}>
                                                <div className="space-y-1">
                                                    <CardTitle className="text-lg" dir="auto">{item.title}</CardTitle>
                                                    <div className={cn("flex items-center gap-2 text-sm text-muted-foreground")}>
                                                        <Calendar className="h-4 w-4" />
                                                        <span>
                                                            {formatDate(item.startDate)} - {item.isOngoing ? tRecentWork('ongoing') : formatDate(item.endDate || "")}
                                                        </span>
                                                        {item.isOngoing && (
                                                            <Badge variant="secondary">{tRecentWork('ongoing')}</Badge>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className={cn("flex gap-2")}>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handleEditWork(index)}
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => removeWork(index)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-gray-700 mb-3" dir="auto">{item.description}</p>
                                            {item.link && (
                                                <a
                                                    href={item.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={cn("inline-flex items-center gap-1 text-primary hover:underline")}
                                                >
                                                    <ExternalLink className="h-4 w-4" />
                                                    {tRecentWork('viewProject')}
                                                </a>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}

                        {/* Add/Edit Form */}
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    {editingWorkIndex !== null ? tRecentWork('editWork') : tRecentWork('addWork')}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 @content-sm/page:grid-cols-2 gap-3 @content-sm/page:gap-4">
                                    <div>
                                        <label htmlFor="work-title" className="text-sm font-medium flex items-center gap-1">
                                            {tRecentWork('workTitle')}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <Input
                                            id="work-title"
                                            value={workFormData.title}
                                            onChange={(e) => setWorkFormData({ ...workFormData, title: e.target.value })}
                                            placeholder={tRecentWork('workTitlePlaceholder')}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="work-link" className="text-sm font-medium">{tRecentWork('projectLink')}</label>
                                        <Input
                                            id="work-link"
                                            value={workFormData.link}
                                            onChange={(e) => setWorkFormData({ ...workFormData, link: e.target.value })}
                                            placeholder="https://..."
                                            type="url"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="work-description" className="text-sm font-medium flex items-center gap-1">
                                        {tRecentWork('workDescription')}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <Textarea
                                        id="work-description"
                                        value={workFormData.description}
                                        onChange={(e) => setWorkFormData({ ...workFormData, description: e.target.value })}
                                        placeholder={tRecentWork('descriptionPlaceholder')}
                                        rows={3}
                                    />
                                </div>

                                <div className="grid grid-cols-1 @content-sm/page:grid-cols-2 gap-3 @content-sm/page:gap-4">
                                    <div>
                                        <label htmlFor="work-start-date" className="text-sm font-medium flex items-center gap-1">
                                            {tRecentWork('startDate')}
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <Input
                                            id="work-start-date"
                                            type="date"
                                            value={workFormData.startDate}
                                            onChange={(e) => setWorkFormData({ ...workFormData, startDate: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="work-end-date" className="text-sm font-medium">
                                            {tRecentWork('endDate')}
                                            {!workFormData.isOngoing && <span className="text-red-500 ms-1">*</span>}
                                        </label>
                                        <Input
                                            id="work-end-date"
                                            type="date"
                                            value={workFormData.endDate}
                                            onChange={(e) => setWorkFormData({ ...workFormData, endDate: e.target.value })}
                                            disabled={workFormData.isOngoing}
                                        />
                                    </div>
                                </div>

                                <div className={cn("flex items-center gap-2")}>
                                    <Checkbox
                                        id="ongoing"
                                        checked={workFormData.isOngoing}
                                        onCheckedChange={(checked) => setWorkFormData({
                                            ...workFormData,
                                            isOngoing: !!checked,
                                            endDate: checked ? "" : workFormData.endDate
                                        })}
                                    />
                                    <label htmlFor="ongoing" className="text-sm font-medium">
                                        {tRecentWork('ongoingProject')}
                                    </label>
                                </div>

                                <div className={cn("flex gap-2 pt-4")}>
                                    <Button
                                        type="button"
                                        onClick={handleSaveWork}
                                        disabled={!isWorkFormValid}
                                    >
                                        {editingWorkIndex !== null ? tRecentWork('updateWork') : tRecentWork('addWork')}
                                    </Button>
                                    {editingWorkIndex !== null && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={resetWorkForm}
                                        >
                                            {tRecentWork('cancel')}
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>

                    </TabsContent>

                    {/* ── Social ── */}
                    <TabsContent value="social" forceMount className="space-y-8 data-[state=inactive]:hidden mt-6">
                {/* Social Links */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t('social.title')}</CardTitle>
                        <CardDescription>{t('social.description')}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="personalWebsite"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('personalWebsite')}</FormLabel>
                                    <FormControl>
                                        <Input {...field} type="url" placeholder="https://example.com" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="linkedinProfile"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('linkedin')}</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-muted-foreground">linkedin.com/in/</span>
                                            <Input {...field} placeholder="your-profile" />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

{/* Twitter field removed - now using otherSocialLinks */}
                    </CardContent>
                </Card>

                    </TabsContent>

                    {/* ── Privacy ── */}
                    <TabsContent value="privacy" forceMount className="space-y-8 data-[state=inactive]:hidden mt-6">
                {/* Privacy Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            {t('privacy.title')}
                        </CardTitle>
                        <CardDescription>{t('privacy.description')}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Search Visibility */}
                        <FormField
                            control={form.control}
                            name="isSearchable"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <FormLabel className="text-base">
                                            {t('privacy.searchable.title')}
                                        </FormLabel>
                                        <FormDescription>
                                            {t('privacy.searchable.description')}
                                        </FormDescription>
                                    </div>
                                    <FormControl>
                                        <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        {/* Profile Visibility */}
                        <FormField
                            control={form.control}
                            name="profileVisibility"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('privacy.visibility.title')}</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="PUBLIC">{t('privacy.visibility.public')}</SelectItem>
                                            <SelectItem value="MEMBERS">{t('privacy.visibility.members')}</SelectItem>
                                            <SelectItem value="PRIVATE">{t('privacy.visibility.private')}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormDescription>
                                        {t('privacy.visibility.description')}
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Granular Privacy Controls */}
                        <div className="space-y-4">
                            <h4 className="text-sm font-medium">{t('privacy.showInProfile')}</h4>
                            
                            <FormField
                                control={form.control}
                                name="showEmail"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>{t('privacy.showEmail.title')}</FormLabel>
                                            <FormDescription className="text-xs">
                                                {t('privacy.showEmail.description')}
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="showPhoneNumber"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>{t('privacy.showPhone.title')}</FormLabel>
                                            <FormDescription className="text-xs">
                                                {t('privacy.showPhone.description')}
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="showWorkDetails"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>{t('privacy.showWork.title')}</FormLabel>
                                            <FormDescription className="text-xs">
                                                {t('privacy.showWork.description')}
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="showSocialLinks"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>{t('privacy.showSocial.title')}</FormLabel>
                                            <FormDescription className="text-xs">
                                                {t('privacy.showSocial.description')}
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="showLocation"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>{t('privacy.showLocation.title')}</FormLabel>
                                            <FormDescription className="text-xs">
                                                {t('privacy.showLocation.description')}
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </CardContent>
                </Card>
                    </TabsContent>
                </Tabs>

                <DraftBar
                    status={draft.status}
                    savedAt={draft.savedAt}
                    locale={locale}
                    hasChanges={draft.changedKeys.length > 0}
                    publishing={isSubmitting || updating}
                    discarding={discarding}
                    onDiscard={handleDiscard}
                    profileHref={user?.username ? `/profiles/${user.username}` : null}
                />
                </form>
            </Form>
        </div>
    )
}
