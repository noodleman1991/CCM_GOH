"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { BookOpen, CalendarDays, FlaskConical, HeartHandshake, Plus, type LucideIcon } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { OUTPUT_TYPES, outputCreateHref } from "@/lib/collaboration/outputs";
import { removeOutput } from "@/lib/actions/workspace-outputs";
import { OutputCard, type WorkspaceOutput } from "./output-card";
import { ConfirmDialog } from "./confirm-dialog";

const TYPE_ICON: Record<string, LucideIcon> = {
  caseStudy: BookOpen,
  livedExperience: HeartHandshake,
  researchOutput: FlaskConical,
  event: CalendarDays,
};

export default function WorkspaceOutputs({
  outputs,
  collaborationId,
  canEdit,
}: {
  outputs: WorkspaceOutput[];
  collaborationId: string;
  canEdit: boolean;
}) {
  const t = useTranslations("outputs");
  const tType = useTranslations("typedCards");
  const router = useRouter();
  const [pending, start] = useTransition();
  const [adding, setAdding] = useState(outputs.length === 0);
  const [removing, setRemoving] = useState<WorkspaceOutput | null>(null);
  const [gone, setGone] = useState<Set<string>>(new Set());

  const visible = outputs.filter((o) => !gone.has(o.id));

  return (
    <div className="space-y-5">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      {visible.length === 0 && !canEdit && (
        <Card className="p-6 text-sm text-muted-foreground">{t("empty")}</Card>
      )}

      {visible.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((o) => (
            <OutputCard
              key={o.id}
              output={o}
              collaborationId={collaborationId}
              canEdit={canEdit}
              footer={
                canEdit ? (
                  <button
                    onClick={() => setRemoving(o)}
                    disabled={pending}
                    className="text-xs text-muted-foreground hover:text-destructive"
                  >
                    {t("remove")}
                  </button>
                ) : null
              }
            />
          ))}
        </div>
      )}

      {canEdit &&
        (adding ? (
          <Card className="space-y-3 p-4">
            <p className="font-medium text-ccm-midnight">{t("pickType")}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {OUTPUT_TYPES.map((d) => {
                const Icon = TYPE_ICON[d.type] ?? Plus;
                return (
                  <button
                    key={d.type}
                    onClick={() => {
                      const href = outputCreateHref(d.type, collaborationId);
                      if (href) router.push(href);
                    }}
                    className="flex items-start gap-3 rounded-lg border p-3 text-start transition-colors hover:border-ccm-sea/50 hover:bg-ccm-sky/5"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ccm-sky/20 text-ccm-sea">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium text-ccm-midnight">{tType(`type.${d.type}`)}</span>
                      <span className="block text-xs text-muted-foreground">{t(`typeHint.${d.type}`)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            {visible.length > 0 && (
              <Button size="sm" variant="ghost" onClick={() => setAdding(false)}>
                {t("cancelAdd")}
              </Button>
            )}
          </Card>
        ) : (
          <Button size="sm" onClick={() => setAdding(true)} className="gap-1.5">
            <Plus className="size-4" aria-hidden /> {t("addOutput")}
          </Button>
        ))}

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(o) => !o && setRemoving(null)}
        title={t("removeTitle")}
        body={t("removeBody")}
        confirmLabel={t("remove")}
        onConfirm={async () => {
          if (!removing) return;
          const target = removing;
          await new Promise<void>((resolve) =>
            start(async () => {
              const res = await removeOutput({ collaborationId, outputId: target.id });
              if (res.ok) {
                setGone((g) => new Set(g).add(target.id));
                router.refresh();
              } else toast.error(res.error);
              resolve();
            })
          );
        }}
      />
    </div>
  );
}
