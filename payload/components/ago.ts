/** "today", "yesterday", "9 days ago" for the admin home's lists. Pure. */
const DAY = 86_400_000;
const days = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** `n` whole days back from today. */
export const daysAgo = (n: number) => days.format(-n, "day");

/** How long ago an ISO date was, to the nearest day. */
export const ago = (iso: string, now = Date.now()) => daysAgo(Math.round((now - new Date(iso).getTime()) / DAY));
