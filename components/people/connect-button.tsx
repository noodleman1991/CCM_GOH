"use client";

import { useState, useTransition } from "react";
import { useUser } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { requestContact } from "@/lib/actions/requests";
import { useCollaboration } from "@/hooks/use-collaboration";
import type { RequestStatus } from "@/generated/prisma";

/**
 * Ask to connect, with a short optional note first (opening-collaboration
 * spec C5). Shown on a person's card and their profile. Only people open to
 * collaborating take new requests; an existing request or connection keeps
 * showing its state. A DECLINED request shows a fresh button on purpose: the
 * action enforces the cooldown and says why, rather than silently blocking.
 */
export function ConnectButton({
  person,
  status,
  className,
  variant = "ghost",
}: {
  person: { id: string; name: string; openToCollaboration?: boolean | null };
  /** The viewer's request with them, read on the server (lib/requests/contact-status.ts). */
  status?: RequestStatus | null;
  className?: string;
  variant?: "ghost" | "outline" | "default";
}) {
  const t = useTranslations("collabSpace");
  const tConnect = useTranslations("collaborate.connect");
  // Root-scoped: the action answers expected outcomes (cooldown) with a catalogue key.
  const tRoot = useTranslations();
  const { isSignedIn, user: viewer } = useUser();
  const access = useCollaboration();
  const [asking, setAsking] = useState(false);
  const [note, setNote] = useState("");
  const [pending, startAction] = useTransition();
  const [state, setState] = useState<"PENDING" | "ACCEPTED" | null>(
    status === "PENDING" || status === "ACCEPTED" ? status : null
  );

  const self = viewer?.id === person.id;
  if (!isSignedIn || !access.people || self || (person.openToCollaboration !== true && state === null)) return null;

  const send = () =>
    startAction(async () => {
      const res = await requestContact(person.id, note.trim() || undefined);
      if (res.ok) {
        setState(res.status);
        setAsking(false);
      } else toast.error(res.code ? tRoot(res.error) : res.error);
    });

  return (
    <>
      <Button
        type="button"
        variant={variant}
        className={className}
        disabled={pending || state !== null}
        onClick={() => setAsking(true)}
      >
        <UserPlus className="size-4" aria-hidden />
        {state === "ACCEPTED" ? t("connected") : state === "PENDING" ? t("requested") : t("connect")}
      </Button>
      <Dialog open={asking} onOpenChange={setAsking}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{tConnect("title", { name: person.name })}</DialogTitle>
            <DialogDescription>{tConnect("help")}</DialogDescription>
          </DialogHeader>
          <label className="space-y-1.5 text-sm font-semibold text-ccm-midnight">
            <span>{tConnect("noteLabel")}</span>
            <Textarea
              value={note}
              maxLength={300}
              rows={3}
              onChange={(e) => setNote(e.target.value)}
              placeholder={tConnect("notePlaceholder")}
            />
          </label>
          <DialogFooter className="gap-2">
            <Button type="button" variant="ghost" className="min-h-11" onClick={() => setAsking(false)} disabled={pending}>
              {tConnect("cancel")}
            </Button>
            <Button type="button" className="min-h-11" onClick={send} disabled={pending}>
              {tConnect("send")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
