"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useAuth } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { startConversation } from "@/lib/actions/messaging";
import { useCollaboration } from "@/hooks/use-collaboration";

/** "Message" button on a public profile — opens (or creates) a 1:1 thread. */
export function MessageUserButton({ targetUserId, className }: { targetUserId: string; className?: string }) {
  const t = useTranslations("messages");
  const router = useRouter();
  const { isSignedIn, userId } = useAuth();
  const [pending, setPending] = useState(false);
  const access = useCollaboration();

  // Direct messages are behind the engagement flag; with it off the target
  // page redirects home, so the button must not exist at all.
  if (!access.messages || !isSignedIn || userId === targetUserId) return null;

  const open = async () => {
    setPending(true);
    try {
      const res = await startConversation(targetUserId);
      if (!res.ok) return toast.error(res.error);
      router.push(`/messages?c=${res.id}`);
    } finally {
      setPending(false);
    }
  };

  return (
    <Button variant="outline" className={className} onClick={open} disabled={pending}>
      <MessageCircle className="size-4" aria-hidden />
      {t("messageButton")}
    </Button>
  );
}
