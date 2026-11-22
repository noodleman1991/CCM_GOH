"use client"

import { useState, type ReactNode } from "react"
import { ChevronDown } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"

/**
 * The optional questions of a step, folded away so the step shows what it
 * needs first. Opens by itself when something in it is already filled in, or
 * when one of its answers needs fixing.
 */
export function MoreFields({
  label,
  hint,
  filled,
  hasError,
  children,
}: {
  label: string
  hint?: string
  /** Something inside already has an answer. */
  filled: boolean
  /** Something inside needs fixing. */
  hasError: boolean
  children: ReactNode
}) {
  const [open, setOpen] = useState(filled)
  // An answer that needs fixing is never folded away.
  const shown = open || hasError

  return (
    <Collapsible open={shown} onOpenChange={setOpen} className="rounded-xl border border-dashed">
      <CollapsibleTrigger className="flex min-h-12 w-full items-center gap-3 rounded-xl px-4 py-3 text-start font-body font-normal outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ccm-sea">
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-ccm-midnight">{label}</span>
          {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
        </span>
        <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", shown && "rotate-180")} aria-hidden />
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-4 px-4 pb-4 pt-1">{children}</CollapsibleContent>
    </Collapsible>
  )
}
