/**
 * The one reading of an ORCID iD, shared by the profile form, the save route,
 * the import route and the public profile — so what the form accepts is what
 * gets stored, imported from and linked to.
 *
 * Pure (no server imports): the profile editor's schema uses it in the browser.
 *
 * People paste their iD in many shapes — the orcid.org link ORCID tells them to
 * share, the bare 0000-0000-0000-0000 form, the digits without hyphens, a
 * lowercase check "x". All of those are one iD. The last character is a check
 * character (ISO 7064 MOD 11-2), so a mistyped or swapped digit is caught here
 * instead of becoming a link to someone else's record, or to nothing.
 * https://support.orcid.org/hc/en-us/articles/360006897674
 */
import * as z from "zod";
import { LIMITS } from "@/lib/validation/limits";

export type OrcidIdParse =
  | { ok: true; id: string }
  | { ok: false; reason: "empty" | "format" | "checksum" };

/** ISO 7064 MOD 11-2 check character for the first 15 digits. */
function checkCharacter(base15: string): string {
  let total = 0;
  for (const ch of base15) total = (total + Number(ch)) * 2;
  const result = (12 - (total % 11)) % 11;
  return result === 10 ? "X" : String(result);
}

export function parseOrcidId(input: string | null | undefined): OrcidIdParse {
  const trimmed = (input ?? "").trim();
  if (!trimmed) return { ok: false, reason: "empty" };

  const compact = trimmed
    .replace(/^(?:https?:\/\/)?(?:www\.)?orcid\.org\//i, "")
    .replace(/^orcid(?:\s*i[dD])?\s*:?\s*/i, "")
    .replace(/\/+$/, "")
    .replace(/[\s-]/g, "")
    .toUpperCase();

  if (!/^\d{15}[\dX]$/.test(compact)) return { ok: false, reason: "format" };
  if (checkCharacter(compact.slice(0, 15)) !== compact[15]) return { ok: false, reason: "checksum" };

  return { ok: true, id: compact.replace(/(.{4})(?!$)/g, "$1-") };
}

/** The stored form (0000-0002-1825-0097), or null when it isn't a valid iD. */
export function canonicalOrcidId(input: string | null | undefined): string | null {
  const parsed = parseOrcidId(input);
  return parsed.ok ? parsed.id : null;
}

/** The public record address, or null when it isn't a valid iD. */
export function orcidUrl(input: string | null | undefined): string | null {
  const id = canonicalOrcidId(input);
  return id ? `https://orcid.org/${id}` : null;
}

/**
 * The profile field: empty, or something that reads as a valid iD. Messages are
 * passed in so the editor speaks the member's language and the API stays plain.
 */
export function orcidIdSchema(messages: { tooLong: string; format: string; checksum: string }) {
  return z
    .string()
    .max(LIMITS.profile.orcidId, messages.tooLong)
    .superRefine((value, ctx) => {
      const parsed = parseOrcidId(value);
      if (!parsed.ok && parsed.reason !== "empty") {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: messages[parsed.reason] });
      }
    });
}
