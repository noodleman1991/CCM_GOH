/**
 * Pure helpers for workspace thread chat: laying messages out into day
 * breaks and same-author runs, the @-mention being typed, and splitting a
 * message into text / links / mentions for display. Safe for client and
 * server; no React.
 */

export type ChatLike = { id: string; authorId: string | null; createdAt: string; parentId: string | null };

export type ChatItem<M extends ChatLike> =
  | { kind: "day"; key: string; date: string }
  | { kind: "message"; message: M; startsRun: boolean };

/** Messages by one person within this gap read as one run (one name + avatar). */
export const RUN_GAP_MS = 5 * 60_000;

/** Local calendar day, e.g. "2026-11-20". */
export function localDayKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Chronological messages → day separators + messages, each flagged with
 * whether it starts a new run (new day, new author, a long pause, or a reply
 * — a reply always shows who's speaking above its quote).
 */
export function layoutMessages<M extends ChatLike>(
  messages: M[],
  dayKey: (iso: string) => string = localDayKey,
  gapMs: number = RUN_GAP_MS
): ChatItem<M>[] {
  const out: ChatItem<M>[] = [];
  let prev: M | null = null;
  let prevDay: string | null = null;
  for (const m of messages) {
    const day = dayKey(m.createdAt);
    if (day !== prevDay) {
      out.push({ kind: "day", key: day, date: m.createdAt });
      prevDay = day;
      prev = null;
    }
    const startsRun =
      !prev ||
      prev.authorId !== m.authorId ||
      m.authorId === null ||
      !!m.parentId ||
      new Date(m.createdAt).getTime() - new Date(prev.createdAt).getTime() > gapMs;
    out.push({ kind: "message", message: m, startsRun });
    prev = m;
  }
  return out;
}

/** "Today" / "Yesterday" / null (use a full date) for a day separator. */
export function relativeDay(iso: string, now: Date = new Date(), dayKey: (iso: string) => string = localDayKey) {
  const key = dayKey(iso);
  if (key === dayKey(now.toISOString())) return "today" as const;
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  if (key === dayKey(y.toISOString())) return "yesterday" as const;
  return null;
}

// ── @mentions while typing ──────────────────────────────────────────────────

/** Same character rules as lib/comments/mentions.ts (what the server parses). */
const TYPING_MENTION_RE = /(?:^|[^\w@])@([a-zA-Z0-9_.-]{0,40})$/;

/** The "@que" right before the caret, if the caret is inside a mention. */
export function mentionAt(text: string, caret: number): { start: number; query: string } | null {
  const before = text.slice(0, caret);
  const m = TYPING_MENTION_RE.exec(before);
  if (!m) return null;
  return { start: caret - m[1].length - 1, query: m[1] };
}

export type Mentionable = { userId: string; name: string; username?: string | null };

/** Members to suggest for "@query": username/first-name prefix first, then any match. */
export function matchMentionables<T extends Mentionable>(members: T[], query: string, limit = 6): (T & { username: string })[] {
  const q = fold(query);
  const withHandle = members.filter((m): m is T & { username: string } => !!m.username);
  if (!q) return withHandle.slice(0, limit);
  const scored = withHandle
    .map((m) => {
      const u = fold(m.username);
      const n = fold(m.name);
      const words = n.split(/\s+/);
      const score = u.startsWith(q) ? 0 : words.some((w) => w.startsWith(q)) ? 1 : u.includes(q) || n.includes(q) ? 2 : 3;
      return { m, score };
    })
    .filter((x) => x.score < 3)
    .sort((a, b) => a.score - b.score || a.m.name.localeCompare(b.m.name));
  return scored.slice(0, limit).map((x) => x.m);
}

function fold(s: string) {
  return s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Text with "@query" (ending at the caret) replaced by "@username ". */
export function insertMention(text: string, at: { start: number; query: string }, username: string) {
  const end = at.start + 1 + at.query.length;
  const rest = text.slice(end).replace(/^\s/, "");
  const next = `${text.slice(0, at.start)}@${username} ${rest}`;
  return { text: next, caret: at.start + username.length + 2 };
}

// ── Display ────────────────────────────────────────────────────────────────

export type BodyPart = { type: "text"; value: string } | { type: "link"; value: string } | { type: "mention"; value: string };

const BODY_RE = /(https?:\/\/[^\s<>"']*[^\s<>"'.,;:!?)\]}])|(^|[^\w@])@([a-zA-Z0-9_.-]{2,40})/g;

/**
 * Split a message into plain text, links and @mentions. Only mentions of
 * known usernames are marked (the rest stay text), matching who the server
 * actually notified.
 */
export function splitBody(body: string, usernames: ReadonlySet<string>): BodyPart[] {
  const parts: BodyPart[] = [];
  let last = 0;
  const push = (p: BodyPart) => {
    const prev = parts[parts.length - 1];
    if (p.type === "text" && prev?.type === "text") prev.value += p.value;
    else if (p.value) parts.push(p);
  };
  BODY_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = BODY_RE.exec(body)) !== null) {
    if (m[1]) {
      push({ type: "text", value: body.slice(last, m.index) });
      push({ type: "link", value: m[1] });
      last = m.index + m[0].length;
    } else {
      const lead = m[2] ?? "";
      const handle = m[3];
      if (!usernames.has(handle.toLowerCase())) continue;
      push({ type: "text", value: body.slice(last, m.index) + lead });
      push({ type: "mention", value: handle });
      last = m.index + m[0].length;
    }
  }
  push({ type: "text", value: body.slice(last) });
  return parts;
}
