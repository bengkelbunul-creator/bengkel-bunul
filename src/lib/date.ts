/**
 * Formats a Date into YYYY-MM-DD in Asia/Jakarta (WIB) timezone.
 */
export function formatWibDateYMD(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/**
 * Parses a YYYY-MM-DD string into a UTC-midnight Date for calendar arithmetic.
 */
export function parseYMD(val: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month ||
    parsed.getUTCDate() !== day
  ) {
    return null;
  }
  return parsed;
}

/**
 * Returns today's YYYY-MM-DD string in WIB plus `offsetDays`.
 */
export function getWibDateOffsetYMD(
  offsetDays: number,
  now: Date = new Date()
): string {
  const todayWib = parseYMD(formatWibDateYMD(now));
  if (!todayWib) return "";
  todayWib.setUTCDate(todayWib.getUTCDate() + offsetDays);
  return todayWib.toISOString().slice(0, 10);
}

/**
 * Returns the upcoming Saturday (or Sunday if tomorrow is Sunday, or next Saturday if today is Friday/Saturday? Wait: H+1..H+30!).
 * Finds the nearest weekend day (Saturday or Sunday) that is at least H+1 in WIB.
 */
export function getNextWeekendWibYMD(now: Date = new Date()): string {
  const tomorrow = parseYMD(getWibDateOffsetYMD(1, now));
  if (!tomorrow) return "";

  for (let i = 0; i < 7; i++) {
    const candidate = new Date(tomorrow);
    candidate.setUTCDate(tomorrow.getUTCDate() + i);
    const day = candidate.getUTCDay();
    if (day === 6 || day === 0) {
      return candidate.toISOString().slice(0, 10);
    }
  }
  return tomorrow.toISOString().slice(0, 10);
}
