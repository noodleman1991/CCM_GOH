"use client"

import React from "react"
import Image from "next/image"
import { useTranslations, useLocale } from "next-intl"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { ArrowRight, ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { rtlLocales } from "@/i18n/routing"

interface ModernContentAreaProps {
  children: React.ReactNode
  currentStep: number
  totalSteps: number
  /** Short names for the steps, shown as the progress ("You", "Your work"…). */
  stepLabels?: string[]
  onNextAction: () => void
  onPreviousAction: () => void
  /** Offered on optional steps: move on without filling anything in. */
  onSkipAction?: () => void
  /** Beside the questions on wide screens: the member's card as it will look. */
  preview?: React.ReactNode
  isSubmitting?: boolean
  canGoNext?: boolean
  canGoPrevious?: boolean
  isConfirmed?: boolean
  className?: string
}

/**
 * The frame around onboarding: where you are (a labelled progress along the
 * top), the questions, your card filling in beside them, and Back / Skip /
 * Continue always within reach at the bottom. The page scrolls as one, so
 * phones keep their native scrolling and the keyboard never hides a field
 * inside a nested scroller.
 */
export function ModernContentArea({
  children,
  currentStep,
  totalSteps,
  stepLabels,
  onNextAction,
  onPreviousAction,
  onSkipAction,
  preview,
  isSubmitting = false,
  canGoNext = true,
  canGoPrevious = true,
  isConfirmed = true,
  className
}: ModernContentAreaProps) {
  const t = useTranslations("onboarding")
  const locale = useLocale()
  const isRTL = rtlLocales.includes(locale)
  const reduceMotion = useReducedMotion()
  const isLastStep = currentStep === totalSteps - 1
  const label = stepLabels?.[currentStep]

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Only on navigation steps; the last step submits natively (type="submit").
    // preventDefault matters: on the step before the last this very button is
    // re-rendered as the submit button before the browser acts on the click,
    // which submitted the whole onboarding a step early (fixed 2026-10-08).
    e.preventDefault()
    onNextAction()
  }

  return (
    <div className={cn("flex min-h-dvh flex-col bg-muted/40", className)} dir={isRTL ? "rtl" : "ltr"}>
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3 sm:px-6">
          <Image
            src="/connecting-climate-minds-logo.png"
            alt={t("title")}
            width={112}
            height={44}
            className="h-9 w-auto shrink-0"
            priority
          />
          {/* Where you are. Labelled on wide screens; a line of text on phones. */}
          {stepLabels && stepLabels.length === totalSteps ? (
            <ol className="hidden flex-1 items-center gap-2 md:flex" aria-label={t("stepOf", { current: currentStep + 1, total: totalSteps })}>
              {stepLabels.map((name, i) => (
                <li key={name} className="flex min-w-0 flex-1 flex-col gap-1.5" aria-current={i === currentStep ? "step" : undefined}>
                  <span
                    className={cn(
                      "h-1 rounded-full transition-colors duration-300",
                      i < currentStep ? "bg-ccm-sea" : i === currentStep ? "bg-ccm-water" : "bg-border"
                    )}
                    aria-hidden
                  />
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 truncate text-xs",
                      i === currentStep ? "font-semibold text-ccm-midnight" : "text-muted-foreground"
                    )}
                  >
                    {i < currentStep && <Check className="size-3 shrink-0 text-ccm-sea" aria-hidden />}
                    {name}
                  </span>
                </li>
              ))}
            </ol>
          ) : null}
          <p className={cn("ms-auto text-sm text-muted-foreground", stepLabels && "md:hidden")}>
            {t("stepOf", { current: currentStep + 1, total: totalSteps })}
            {label && <span className="font-semibold text-ccm-midnight"> · {label}</span>}
          </p>
        </div>
        {/* Phones: the same progress as one thin bar. */}
        <div className="h-0.5 bg-border md:hidden" aria-hidden>
          <div
            className="h-full bg-ccm-water transition-[width] duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </header>

      <main className="flex-1">
        <div
          className={cn(
            "mx-auto grid max-w-6xl gap-8 px-4 py-6 sm:px-6 lg:py-10",
            preview && "lg:grid-cols-[minmax(0,1fr)_20rem] xl:gap-12"
          )}
        >
          <div className="min-w-0 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border/60 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStep}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
          {preview && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">{preview}</div>
            </aside>
          )}
        </div>
      </main>

      <footer className="sticky bottom-0 z-20 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:px-6">
          {/* One order for every locale: the document's dir mirrors the row,
              and the arrows flip with rtl:-scale-x-100 (Slice 13c). */}
          <Button
            type="button"
            variant="ghost"
            onClick={onPreviousAction}
            disabled={!canGoPrevious || currentStep === 0}
            className={cn("min-h-11 gap-2", currentStep === 0 && "invisible")}
          >
            <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden />
            {t("back")}
          </Button>

          <div className="ms-auto flex items-center gap-2">
            {onSkipAction && !isLastStep && (
              <Button type="button" variant="ghost" className="min-h-11 text-muted-foreground" onClick={onSkipAction}>
                {t("skipForNow")}
              </Button>
            )}
            <Button
              // A different element for Next and for Complete, so a Next click
              // can never land on the submit button.
              key={isLastStep ? "complete" : "next"}
              type={isLastStep ? "submit" : "button"}
              onClick={isLastStep ? undefined : handleNext}
              disabled={!canGoNext || isSubmitting || (isLastStep && !isConfirmed)}
              className="min-h-11 min-w-32 gap-2"
            >
              {isSubmitting && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />}
              <span>
                {isSubmitting ? t("submitting") : isLastStep ? t("steps.review.completeOnboarding") : t("next")}
              </span>
              {!isSubmitting && !isLastStep && <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />}
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
