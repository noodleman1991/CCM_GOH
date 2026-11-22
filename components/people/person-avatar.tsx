import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

/**
 * Initials sit on one of a few brand tints, picked from the name so the same
 * person always gets the same one and a page of people without photos isn't
 * one colour.
 */
const TINTS = [
  "bg-ccm-sky/40 text-ccm-midnight",
  "bg-ccm-water/15 text-ccm-sea",
  "bg-ccm-amber/25 text-ccm-midnight",
  "bg-ccm-sea/12 text-ccm-sea",
  "bg-ccm-slate/25 text-ccm-midnight",
] as const;

function tintFor(name: string): string {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return TINTS[h % TINTS.length];
}

/** Up to two letters from the name ("Natalia Belmar Aedo" → "NB"), in any script. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.slice(0, 2).map((w) => Array.from(w)[0] ?? "");
  return letters.join("").toLocaleUpperCase() || "?";
}

/**
 * A member's face: their photo, or their initials on a tint. Generic
 * silhouettes count as no photo (components/ui/avatar.tsx leaves them out).
 */
export function PersonAvatar({
  name,
  image,
  initials,
  className,
  decorative = false,
}: {
  name: string;
  image?: string | null;
  /** Precomputed initials (user service); worked out from `name` otherwise. */
  initials?: string | null;
  /** Size and ring classes; size-10 when omitted. */
  className?: string;
  /** Next to the name already: the photo needs no alt text of its own. */
  decorative?: boolean;
}) {
  return (
    <Avatar className={cn("size-10", className)}>
      {image && <AvatarImage src={image} alt={decorative ? "" : name} />}
      <AvatarFallback className={cn("font-semibold", tintFor(name))} aria-hidden={decorative || undefined}>
        {initials || initialsOf(name)}
      </AvatarFallback>
    </Avatar>
  );
}
