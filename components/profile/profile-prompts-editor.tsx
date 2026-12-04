"use client"

import { useEffect, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { LIMITS } from "@/lib/validation/limits"

type Prompt = { id: string; prompt: Record<string, string>; category?: string }
export type PromptAnswer = { promptId: string; answer: string }

const MAX = 5
type Locale = "en" | "es" | "fr" | "ar"
const promptText = (p: Prompt | undefined, locale: Locale) =>
  p ? p.prompt[locale] || p.prompt.en || Object.values(p.prompt)[0] || "" : ""

/**
 * Pick-and-answer "Hinge-style" prompt editor. Loads the active prompt library;
 * the answers belong to the profile form (`value`/`onChange`), so they autosave
 * into its draft and go live with "Save and view profile" like every other
 * field (the form writes them to /api/profile/prompts).
 */
export function ProfilePromptsEditor({
  value: answers,
  onChange,
  className,
}: {
  value: PromptAnswer[]
  onChange: (next: PromptAnswer[]) => void
  className?: string
}) {
  const locale = useLocale() as Locale
  const t = useTranslations("profile.prompts")
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetch("/api/profile/prompts/available")
      .then((r) => (r.ok ? r.json() : { prompts: [] }))
      .catch(() => ({ prompts: [] }))
      .then((lib) => {
        if (active) setPrompts(lib.prompts || [])
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  const usedIds = new Set(answers.map((a) => a.promptId))
  const available = prompts.filter((p) => !usedIds.has(p.id))

  const addAnswer = () => {
    const next = available[0]
    if (next && answers.length < MAX) onChange([...answers, { promptId: next.id, answer: "" }])
  }
  const removeAnswer = (i: number) => onChange(answers.filter((_, idx) => idx !== i))
  const setPromptId = (i: number, promptId: string) =>
    onChange(answers.map((x, idx) => (idx === i ? { ...x, promptId } : x)))
  const setText = (i: number, answer: string) =>
    onChange(answers.map((x, idx) => (idx === i ? { ...x, answer } : x)))

  if (loading) {
    return (
      <div className={cn("flex items-center gap-2 text-sm text-muted-foreground", className)}>
        <Loader2 className="size-4 animate-spin" /> {t("loading")}
      </div>
    )
  }

  if (prompts.length === 0) return null

  return (
    <div className={cn("space-y-4", className)}>
      {answers.map((a, i) => {
        // The dropdown for THIS row offers its current prompt + any unused ones.
        const options = prompts.filter((p) => p.id === a.promptId || !usedIds.has(p.id))
        return (
          <div key={i} className="rounded-lg border p-4 space-y-3">
            <div className="flex items-start gap-2">
              <Select value={a.promptId} onValueChange={(v) => setPromptId(i, v)}>
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {options.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {promptText(p, locale)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeAnswer(i)}
                aria-label={t("remove")}
              >
                <X className="size-4" />
              </Button>
            </div>
            <Textarea
              value={a.answer}
              onChange={(e) => setText(i, e.target.value)}
              rows={3}
              maxLength={LIMITS.profile.promptAnswer}
              placeholder={t("answerPlaceholder")}
            />
          </div>
        )
      })}

      {answers.length < MAX && available.length > 0 && (
        <Button type="button" variant="outline" size="sm" onClick={addAnswer}>
          <Plus className="size-4 me-1" /> {t("add")}
        </Button>
      )}
    </div>
  )
}
