"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Download, FileText } from "lucide-react";
import { FilterChip } from "@/components/ui/filter-chip";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { versionLabel } from "@/lib/research-outputs/version-label";

type Version = {
  _key: string;
  kind: string;
  lang: string;
  label?: string;
  pages?: number;
  fileUrl?: string;
  fileName?: string;
};

/**
 * Version × language switcher for a research output's documents (SANITY_SCHEMA §4).
 * Chips pick a version; the panel shows its download (file) — the public face of
 * the Documents tab. Mirrors the EmbedPDF-ready download flow.
 */
export function ResearchOutputVersions({ versions }: { versions: Version[] }) {
  const t = useTranslations("researchOutputs");
  const tKinds = useTranslations("researchOutputSubmission.kinds");
  const locale = useLocale();
  const usable = (versions || []).filter((v) => v.fileUrl);
  const [activeKey, setActiveKey] = useState(usable[0]?._key);

  const active = useMemo(() => usable.find((v) => v._key === activeKey) || usable[0], [usable, activeKey]);
  if (usable.length === 0) return null;

  // "Full report · English", never the stored "Full (EN)".
  const labelFor = (v: Version) =>
    versionLabel(v, (kind) => (tKinds.has(kind as never) ? tKinds(kind as never) : null), locale);

  return (
    <Card className="space-y-4 p-5">
      <h3 className="font-heading text-lg font-semibold text-ccm-midnight">{t("documents")}</h3>

      {usable.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {usable.map((v) => (
            <FilterChip key={v._key} label={labelFor(v)} active={active?._key === v._key} onClick={() => setActiveKey(v._key)} />
          ))}
        </div>
      )}

      {active && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 p-4">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="size-5 shrink-0 text-ccm-sea" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ccm-midnight">{labelFor(active)}</p>
              <p className="text-xs text-muted-foreground">
                {active.fileName || active.kind}
                {active.pages ? ` · ${active.pages} ${t("pages")}` : ""}
              </p>
            </div>
          </div>
          {/* TODO(downloads): this anchor is untracked. `versions[].downloadCount`
              is projected by lib/content/outputs.ts but nothing writes it — there
              is no `trackResearchOutputDownload(outputId, versionKey)` in the
              content layer (neither arm) and no route for it. When one exists,
              route this button through hooks/use-download-tracking.ts with a
              `researchOutput` adapter in lib/download-adapters.ts rather than
              adding a bespoke fetch here. */}
          <Button asChild size="sm">
            <a href={active.fileUrl} target="_blank" rel="noopener noreferrer">
              <Download className="size-4" />
              {t("download")}
            </a>
          </Button>
        </div>
      )}
    </Card>
  );
}
