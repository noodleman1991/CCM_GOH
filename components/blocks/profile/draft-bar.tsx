"use client"

import { useEffect, type ReactNode } from "react"
import { useTranslations } from "next-intl"
import { Check, CloudOff, History, Loader2, Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import type { DraftStatus } from "@/components/blocks/profile/use-profile-draft"

/** "14:32" for today, "2 Dec, 14:32" for an older draft. */
function when(at: Date, locale: string) {
    const today = at.toDateString() === new Date().toDateString()
    return new Intl.DateTimeFormat(
        locale,
        today ? { hour: "2-digit", minute: "2-digit" } : { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" },
    ).format(at)
}

/** Where the member's edits are: being saved, kept as a private draft, or all on the profile. */
function DraftStatusLine({
    status,
    savedAt,
    locale,
    hasChanges,
    className,
}: {
    status: DraftStatus
    savedAt: Date | null
    locale: string
    hasChanges: boolean
    className?: string
}) {
    const t = useTranslations("profile.edit.draft")
    let content: ReactNode = null
    if (status === "error") {
        content = (
            <>
                <CloudOff className="size-4 shrink-0 text-ccm-amber" aria-hidden />
                <span>{t("error")}</span>
            </>
        )
    } else if (status === "pending" || status === "saving") {
        content = (
            <>
                <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden />
                <span>{t("saving")}</span>
            </>
        )
    } else if (hasChanges && savedAt) {
        content = (
            <>
                <Check className="size-4 shrink-0 text-ccm-sea" aria-hidden />
                <span>
                    <span className="font-medium text-foreground">{t("savedAt", { time: when(savedAt, locale) })}</span>
                    <span className="text-muted-foreground"> · {t("onlyYou")}</span>
                </span>
            </>
        )
    } else if (status === "clean") {
        content = (
            <>
                <Check className="size-4 shrink-0 text-ccm-sea" aria-hidden />
                <span>{t("upToDate")}</span>
            </>
        )
    }
    return (
        <p className={cn("flex min-w-0 items-start gap-1.5 text-sm text-muted-foreground [&>svg]:mt-0.5", className)} aria-live="polite">
            {content}
        </p>
    )
}

/**
 * The editor's footer, kept in reach while scrolling: what has happened to the
 * edits, and the way out. With a draft: Discard · Save and view profile.
 * Without: View profile.
 */
export function DraftBar({
    status,
    savedAt,
    locale,
    hasChanges,
    publishing,
    discarding,
    onDiscard,
    profileHref,
}: {
    status: DraftStatus
    savedAt: Date | null
    locale: string
    hasChanges: boolean
    publishing: boolean
    discarding: boolean
    onDiscard: () => void
    /** The public profile without the locale ("/profiles/ada"); null before the member has a username. */
    profileHref: string | null
}) {
    const t = useTranslations("profile.edit.draft")
    const busy = publishing || discarding
    // Floating buttons (the staff "Report a problem") move up above this bar.
    useEffect(() => {
        document.body.setAttribute("data-bottom-bar", "")
        return () => document.body.removeAttribute("data-bottom-bar")
    }, [])
    return (
        <div className="sticky bottom-0 z-30 rounded-t-xl border border-b-0 bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_20px_-14px_rgb(0_0_0/0.35)] backdrop-blur supports-[backdrop-filter]:bg-background/85">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <DraftStatusLine status={status} savedAt={savedAt} locale={locale} hasChanges={hasChanges} className="min-w-0 flex-1 basis-64" />
                <div className="flex w-full gap-2 sm:ms-auto sm:w-auto">
                    {hasChanges && (
                        <Button type="button" variant="ghost" className="min-h-11 shrink-0" onClick={onDiscard} disabled={busy}>
                            {discarding ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Undo2 className="size-4 rtl:-scale-x-100" aria-hidden />}
                            <span className="sm:hidden">{t("discardShort")}</span>
                            <span className="hidden sm:inline">{t("discard")}</span>
                        </Button>
                    )}
                    {hasChanges || !profileHref ? (
                        <Button type="submit" className="min-h-11 flex-1 sm:flex-none" disabled={busy || status === "loading"}>
                            {publishing && <Loader2 className="size-4 animate-spin" aria-hidden />}
                            {publishing ? t("publishing") : t("publish")}
                        </Button>
                    ) : (
                        <Button asChild variant="outline" className="min-h-11 flex-1 sm:flex-none">
                            <Link href={profileHref}>{t("viewProfile")}</Link>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}

/** On opening the editor with a saved draft: say why the form shows edits that aren't live. */
export function RestoredDraftNotice({
    at,
    locale,
    onDiscard,
    discarding,
}: {
    at: Date
    locale: string
    onDiscard: () => void
    discarding: boolean
}) {
    const t = useTranslations("profile.edit.draft")
    return (
        <div role="status" className="flex flex-col gap-3 rounded-xl border border-ccm-sea/25 bg-ccm-sea/5 p-4 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3">
                <History className="mt-0.5 size-5 shrink-0 text-ccm-sea" aria-hidden />
                <div className="min-w-0 text-sm">
                    <p className="font-medium text-foreground">{t("restoredTitle")}</p>
                    <p className="text-muted-foreground">{t("restoredBody", { time: when(at, locale) })}</p>
                </div>
            </div>
            <Button type="button" variant="outline" size="sm" className="min-h-11 self-start sm:min-h-9 sm:self-center" onClick={onDiscard} disabled={discarding}>
                {t("discard")}
            </Button>
        </div>
    )
}
