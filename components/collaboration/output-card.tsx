"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, PencilLine } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  OUTPUT_TYPES,
  isUntitledOutput,
  outputDetailHref,
  outputEditHref,
} from "@/lib/collaboration/outputs";

export type WorkspaceOutput = {
  id: string;
  sanityId: string;
  sanityType: string;
  title: string;
  status: string;
  slug: string | null;
};

/** Pipeline status → pill. One map for Home and the Outputs tab. */
export const OUTPUT_STATUS_BADGE: Record<string, { key: string; cls: string }> = {
  draft: { key: "statusDraft", cls: "bg-muted text-muted-foreground" },
  pending: { key: "statusPending", cls: "bg-ccm-amber/20 text-[#92610a]" },
  revision: { key: "statusRevision", cls: "bg-ccm-amber/30 text-[#92610a]" },
  approved: { key: "statusApproved", cls: "bg-[#d7f0dc] text-[#1d7a36]" },
};

/**
 * One output: what kind it is, what it's called, where it stands, and the
 * one thing to do next — read it (published), or keep working on it (not yet).
 * An untitled output says so in words and offers the fix.
 */
export function OutputCard({
  output,
  collaborationId,
  canEdit,
  footer,
}: {
  output: WorkspaceOutput;
  collaborationId: string;
  canEdit: boolean;
  /** Extra controls (e.g. remove) rendered on the status row. */
  footer?: React.ReactNode;
}) {
  const t = useTranslations("outputs");
  const tType = useTranslations("typedCards");
  const def = OUTPUT_TYPES.find((d) => d.type === output.sanityType);
  const typeLabel = def ? tType(`type.${def.type}`) : output.sanityType;
  const badge = OUTPUT_STATUS_BADGE[output.status] ?? OUTPUT_STATUS_BADGE.draft;
  const published = output.status === "approved" && !!output.slug;
  const untitled = isUntitledOutput(output.title);
  // A published piece is edited through review, not the submit form.
  const editHref =
    canEdit && output.status !== "approved" ? outputEditHref(output.sanityType, output.sanityId, collaborationId) : null;
  const primaryHref = published ? outputDetailHref(output.sanityType, output.slug!) : editHref;

  const title = untitled ? (
    <span className="italic text-muted-foreground">{t("untitledOf", { type: typeLabel })}</span>
  ) : (
    <bdi>{output.title}</bdi>
  );

  return (
    <Card className="group relative flex flex-col gap-2 p-4 transition-shadow hover:shadow-md">
      <span className="inline-block w-fit rounded-full bg-ccm-sky/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ccm-sea">
        {typeLabel}
      </span>
      {primaryHref ? (
        <Link
          href={primaryHref}
          className="font-medium text-ccm-midnight underline-offset-2 after:absolute after:inset-0 hover:underline"
        >
          {title}
        </Link>
      ) : (
        <p className="font-medium text-ccm-midnight">{title}</p>
      )}
      <div className="relative z-10 mt-auto flex items-center justify-between gap-2">
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold", badge.cls)}>{t(badge.key)}</span>
        {footer}
      </div>
      {published ? (
        <span className="flex items-center gap-1 text-xs font-bold text-ccm-sea">
          {t("readIt")} <ArrowUpRight className="size-3.5 rtl:-scale-x-100" aria-hidden />
        </span>
      ) : output.status === "approved" ? null : editHref ? (
        <span className="flex items-center gap-1 text-xs font-bold text-ccm-sea">
          <PencilLine className="size-3.5" aria-hidden />
          {untitled ? t("giveItATitle") : t("continueEditing")}
        </span>
      ) : (
        <p className="text-xs text-muted-foreground">{t("pendingHint")}</p>
      )}
    </Card>
  );
}
