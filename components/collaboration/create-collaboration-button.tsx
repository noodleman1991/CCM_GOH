"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronRight, Plus } from "lucide-react";
import { createCollaboration } from "@/lib/actions/collaboration";
import { STARTERS, starterStageKeys, type StarterId } from "@/lib/collaboration/starters";
import { LIMITS } from "@/lib/validation/limits";
import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

/** The "new workspace" form. With a starter, it shows the plan the workspace
 *  will begin with and seeds it (lib/collaboration/starters.ts). */
export function CreateCollaborationDialog({
  open,
  onOpenChange,
  starter = null,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  starter?: StarterId | null;
}) {
  const t = useTranslations("collaboration");
  const tc = useTranslations("collabSpace");
  const ts = useTranslations("collabStarters");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState<"PUBLIC" | "MEMBERS">("MEMBERS");
  const [pending, setPending] = useState(false);

  const submit = async () => {
    if (!title.trim()) return;
    setPending(true);
    try {
      const res = await createCollaboration({
        title,
        description,
        visibility,
        ...(starter ? { starter, locale } : {}),
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      onOpenChange(false);
      router.push(`/${locale}/collaborations/${res.id}`);
    } finally {
      setPending(false);
    }
  };

  const stages = starter ? starterStageKeys(starter).map((key) => ts(key)) : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{starter ? ts(`${starter}.title`) : t("createTitle")}</DialogTitle>
          {starter && <DialogDescription>{ts(`${starter}.pitch`)}</DialogDescription>}
        </DialogHeader>
        {starter && (
          <div className="space-y-2 rounded-xl bg-ccm-sky/10 p-3">
            <p className="text-xs font-semibold text-ccm-midnight">{tc("starterPlanLabel")}</p>
            <ol className="flex flex-wrap items-center gap-1 text-xs">
              {stages.map((s, i) => (
                <li key={s} className="flex items-center gap-1">
                  <span className="rounded-full bg-background px-2 py-0.5 text-ccm-midnight shadow-sm">{s}</span>
                  {i < stages.length - 1 && <ChevronRight className="size-3 text-muted-foreground rtl:-scale-x-100" aria-hidden />}
                </li>
              ))}
            </ol>
            <p className="text-xs text-muted-foreground">{tc("starterIncludes", { count: STARTERS[starter].tasks.length })}</p>
          </div>
        )}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="collab-title">{t("titleLabel")}</Label>
            <Input
              id="collab-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={LIMITS.collaboration.title}
              placeholder={starter ? tc("examplePlaceholder", { example: ts(`${starter}.example`) }) : undefined}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) void submit();
              }}
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="collab-desc">{t("descriptionLabel")}</Label>
            <Textarea
              id="collab-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              maxLength={LIMITS.collaboration.description}
            />
          </div>
          <div className="space-y-2">
            <Label>{t("visibilityLabel")}</Label>
            <Select value={visibility} onValueChange={(v) => setVisibility(v as "PUBLIC" | "MEMBERS")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MEMBERS">{t("visibilityMembers")}</SelectItem>
                <SelectItem value="PUBLIC">{t("visibilityPublic")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={submit} disabled={pending || !title.trim()}>
            {t("create")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function CreateCollaborationButton({ label, variant }: { label?: string; variant?: "default" | "outline" } = {}) {
  const t = useTranslations("collaboration");
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        <Plus className="size-4 me-2" />
        {label ?? t("create")}
      </Button>
      {open && <CreateCollaborationDialog open={open} onOpenChange={setOpen} />}
    </>
  );
}
