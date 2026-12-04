"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
    changedFields,
    draftKey,
    usableDraftFields,
    type DraftField,
    type DraftFields,
} from "@/lib/profile/draft"

/**
 * loading: fetching the saved draft · clean: nothing waiting to go live ·
 * pending: a change not sent yet · saving · saved: the draft is on the server ·
 * error: the last save failed (retried on its own).
 */
export type DraftStatus = "loading" | "clean" | "pending" | "saving" | "saved" | "error"

/** Save once typing pauses, but not more than every few seconds. */
const DEBOUNCE_MS = 1500
const MIN_GAP_MS = 3000
const RETRY_MS = 10_000

type Values = Record<string, unknown>
type Stored = { fields: DraftFields; updatedAt: string } | null

/**
 * The profile editor's autosave to a private draft (lib/profile/draft.ts).
 *
 * The form calls `start(live)` once it holds the live profile and gets back
 * the draft fields to lay over it; after that every `onChange(values)` keeps
 * the draft in step: only the fields that differ from the live profile are
 * sent, one request at a time, newest values last. Leaving the page sends what
 * is left with `keepalive`; the browser asks before closing only when a save
 * has failed. `pause()`/`idle()` let publishing run without a save racing it.
 */
export function useProfileDraft() {
    const [stored, setStored] = useState<Stored | undefined>(undefined)
    const [status, setStatus] = useState<DraftStatus>("loading")
    const [savedAt, setSavedAt] = useState<Date | null>(null)
    const [changedKeys, setChangedKeys] = useState<DraftField[]>([])

    const live = useRef<Values | null>(null)
    const latest = useRef<DraftFields>({})
    const onServer = useRef<DraftFields>({})
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
    const retryTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
    const lastSentAt = useRef(0)
    const running = useRef<Promise<void> | null>(null)
    const again = useRef(false)
    const paused = useRef(false)
    const statusRef = useRef<DraftStatus>("loading")
    const flushRef = useRef<(keepalive?: boolean) => Promise<void>>(async () => {})

    const setBoth = useCallback((s: DraftStatus) => {
        statusRef.current = s
        setStatus(s)
    }, [])

    // The saved draft, read once. If it can't be read the editor still works;
    // the next change simply becomes the draft.
    useEffect(() => {
        let active = true
        fetch("/api/profile/draft", { cache: "no-store" })
            .then((r) => (r.ok ? r.json() : { draft: null }))
            .catch(() => ({ draft: null }))
            .then((body: { draft?: Stored }) => {
                if (active) setStored(body.draft ?? null)
            })
        return () => {
            active = false
        }
    }, [])

    const settledStatus = () => (Object.keys(latest.current).length > 0 ? "saved" : "clean")

    /** One PUT of `fields`; true when the server kept it. */
    const sendOnce = useCallback(async (fields: DraftFields, keepalive: boolean) => {
        setBoth("saving")
        lastSentAt.current = Date.now()
        const body = JSON.stringify({ fields })
        try {
            const res = await fetch("/api/profile/draft", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body,
                // A page being closed still delivers its last save (browsers cap these at 64 KB).
                keepalive: keepalive && body.length < 60_000,
            })
            if (!res.ok) {
                const wait = Number(res.headers.get("Retry-After")) * 1000
                throw Object.assign(new Error(String(res.status)), { wait: wait > RETRY_MS ? wait : RETRY_MS })
            }
            const json = (await res.json()) as { savedAt?: string }
            onServer.current = fields
            if (json.savedAt) setSavedAt(new Date(json.savedAt))
            return true
        } catch (e) {
            setBoth("error")
            clearTimeout(retryTimer.current)
            const wait = (e as { wait?: number }).wait ?? RETRY_MS
            retryTimer.current = setTimeout(() => {
                if (!paused.current) void flushRef.current()
            }, wait)
            return false
        }
    }, [setBoth])

    /** Sends the newest changes now (or right after the request under way). */
    const flush = useCallback(async (keepalive = false) => {
        clearTimeout(timer.current)
        if (!live.current) return
        if (running.current) {
            again.current = true
            return running.current
        }
        const job = (async () => {
            let ok = true
            do {
                again.current = false
                const fields = latest.current
                if (draftKey(fields) === draftKey(onServer.current)) continue
                ok = await sendOnce(fields, keepalive)
                if (!ok) break
            } while (again.current)
            if (ok) setBoth(settledStatus())
        })()
        running.current = job
        try {
            await job
        } finally {
            running.current = null
        }
    }, [sendOnce, setBoth])
    useEffect(() => {
        flushRef.current = flush
    }, [flush])

    const schedule = useCallback(() => {
        clearTimeout(timer.current)
        const sinceLast = Date.now() - lastSentAt.current
        timer.current = setTimeout(() => void flush(), Math.max(DEBOUNCE_MS, MIN_GAP_MS - sinceLast))
    }, [flush])

    /**
     * The form now holds the live profile. Returns the saved draft's fields
     * that still apply, for the form to lay over it (their changes then come
     * back through `onChange`), and when that draft was saved (null: none).
     * Call once, after the draft has loaded.
     */
    const start = useCallback((liveValues: Values): { fields: DraftFields; savedAt: Date | null } => {
        live.current = liveValues
        const fields = stored ? usableDraftFields(liveValues, stored.fields) : {}
        onServer.current = stored?.fields ?? {}
        latest.current = fields
        setChangedKeys(Object.keys(fields) as DraftField[])
        const at = stored ? new Date(stored.updatedAt) : null
        setSavedAt(at)
        // A draft with parts that no longer apply is tidied (or removed) on the server.
        if (draftKey(fields) !== draftKey(onServer.current)) {
            setBoth("pending")
            schedule()
        } else {
            setBoth(settledStatus())
        }
        return { fields, savedAt: at }
    }, [stored, schedule, setBoth])

    /** Every change in the form. */
    const onChange = useCallback((values: Values) => {
        if (!live.current || paused.current) return
        const fields = changedFields(live.current, values)
        latest.current = fields
        const keys = Object.keys(fields) as DraftField[]
        setChangedKeys((prev) => (prev.join() === keys.join() ? prev : keys))
        if (draftKey(fields) === draftKey(onServer.current)) {
            clearTimeout(timer.current)
            if (!running.current && statusRef.current !== "error") setBoth(settledStatus())
            return
        }
        if (running.current) {
            again.current = true // goes out with the newest values when this request ends
            return
        }
        if (statusRef.current !== "error") setBoth("pending")
        schedule()
    }, [schedule, setBoth])

    /** Before publishing: no more saves, and none still on the way. */
    const pause = useCallback(async () => {
        paused.current = true
        clearTimeout(timer.current)
        clearTimeout(retryTimer.current)
        await running.current
    }, [])

    /** Publishing failed: carry on saving the draft. */
    const resume = useCallback(() => {
        paused.current = false
        if (draftKey(latest.current) !== draftKey(onServer.current)) {
            setBoth("pending")
            schedule()
        }
    }, [schedule, setBoth])

    /** The profile is now `nextLive` and the server holds no draft (it is
     *  cleared by the same request that publishes). */
    const published = useCallback((nextLive: Values) => {
        clearTimeout(timer.current)
        clearTimeout(retryTimer.current)
        live.current = nextLive
        latest.current = {}
        onServer.current = {}
        setChangedKeys([])
        setBoth("clean")
    }, [setBoth])

    /** The member discards the draft: true once the server has dropped it,
     *  and the form should then reset to the live profile. */
    const discard = useCallback(async () => {
        paused.current = true // no save may land after the delete
        clearTimeout(timer.current)
        clearTimeout(retryTimer.current)
        try {
            await running.current
            const res = await fetch("/api/profile/draft", { method: "DELETE" }).catch(() => null)
            if (!res?.ok) return false
            latest.current = {}
            onServer.current = {}
            setChangedKeys([])
            setBoth("clean")
            return true
        } finally {
            paused.current = false
        }
    }, [setBoth])

    // Leaving: send what's left, and ask first only if saving has been failing.
    useEffect(() => {
        const leave = () => {
            if (paused.current || !live.current) return
            if (draftKey(latest.current) !== draftKey(onServer.current)) void flush(true)
        }
        const onBeforeUnload = (e: BeforeUnloadEvent) => {
            leave()
            if (statusRef.current === "error") e.preventDefault()
        }
        const onHide = () => {
            if (document.visibilityState === "hidden") leave()
        }
        window.addEventListener("beforeunload", onBeforeUnload)
        document.addEventListener("visibilitychange", onHide)
        return () => {
            window.removeEventListener("beforeunload", onBeforeUnload)
            document.removeEventListener("visibilitychange", onHide)
            clearTimeout(retryTimer.current)
            leave() // client-side navigation away from the editor
        }
    }, [flush])

    return {
        /** False until the saved draft has been read. */
        ready: stored !== undefined,
        status,
        savedAt,
        /** Fields that differ from the live profile right now. */
        changedKeys,
        start,
        onChange,
        flush,
        pause,
        resume,
        published,
        discard,
    }
}
