"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Landmark,
  Languages,
  LifeBuoy,
  Microscope,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CreateCollaborationDialog } from "@/components/collaboration/create-collaboration-button";
import { STARTER_IDS, starterStageKeys, type StarterId } from "@/lib/collaboration/starters";
import { cn } from "@/lib/utils";

const LOOK: Record<StarterId, { icon: LucideIcon; tone: string }> = {
  codesignStudy: { icon: Microscope, tone: "bg-ccm-sky/25 text-ccm-sea" },
  emotionsCircle: { icon: HeartHandshake, tone: "bg-ccm-amber/20 text-ccm-midnight" },
  policyBrief: { icon: Landmark, tone: "bg-ccm-water/15 text-ccm-sea" },
  toolkit: { icon: BookOpen, tone: "bg-ccm-sky/25 text-ccm-sea" },
  translateAdapt: { icon: Languages, tone: "bg-ccm-amber/20 text-ccm-midnight" },
  climateEvent: { icon: LifeBuoy, tone: "bg-ccm-water/15 text-ccm-sea" },
};

/**
 * "Ideas to start from": the kinds of work this community does together.
 * Each opens the new-workspace form with that idea's plan shown, and the
 * workspace starts with those stages, first tasks and a doc of questions
 * (lib/collaboration/starters.ts). A blank workspace is one click away.
 */
export function StarterIdeas({ id }: { id: string }) {
  const t = useTranslations("collabSpace");
  const ts = useTranslations("collabStarters");
  const [chosen, setChosen] = useState<StarterId | null>(null);
  const [open, setOpen] = useState(false);

  const start = (starter: StarterId | null) => {
    setChosen(starter);
    setOpen(true);
  };

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id={`${id}-title`} className="font-heading text-2xl font-bold text-ccm-midnight">
            {t("startersTitle")}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{t("startersLede")}</p>
        </div>
        <Button variant="outline" className="min-h-[44px] shrink-0 font-body" onClick={() => start(null)}>
          <Plus className="me-2 size-4" aria-hidden />
          {t("blankWorkspace")}
        </Button>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STARTER_IDS.map((starter) => {
          const { icon: Icon, tone } = LOOK[starter];
          const stages = starterStageKeys(starter).map((key) => ts(key));
          return (
            <li key={starter}>
              <button
                type="button"
                onClick={() => start(starter)}
                className="group flex h-full w-full flex-col gap-3 rounded-xl border bg-card p-5 text-start font-body transition-[border-color,box-shadow] hover:border-ccm-sea/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex items-center gap-3">
                  <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", tone)}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-heading text-lg font-semibold leading-snug text-ccm-midnight">
                    {ts(`${starter}.title`)}
                  </span>
                </span>
                <span className="text-sm text-muted-foreground">{ts(`${starter}.pitch`)}</span>
                <span className="sr-only">{t("starterPlanLabel")}</span>
                <span className="flex flex-wrap gap-1">
                  {stages.map((s, i) => (
                    <span key={s} className="flex items-center gap-1 rounded-full bg-muted py-0.5 pe-2 ps-0.5 text-[11px] text-ccm-midnight/80">
                      <span className="flex size-4 items-center justify-center rounded-full bg-background text-[10px] tabular-nums text-muted-foreground">
                        {i + 1}
                      </span>
                      {s}
                    </span>
                  ))}
                </span>
                <span className="mt-auto flex items-center gap-1 pt-1 text-sm font-semibold text-ccm-sea">
                  {t("startWith")}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {open && (
        <CreateCollaborationDialog
          key={chosen ?? "blank"}
          open={open}
          onOpenChange={setOpen}
          starter={chosen}
        />
      )}
    </section>
  );
}
