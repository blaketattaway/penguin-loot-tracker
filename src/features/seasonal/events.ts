/**
 * Seasonal events — the calendar behind the easter eggs.
 *
 * Kept deliberately short. An event on this calendar dresses the whole app for
 * its dates, so every entry is a decision about how often the guild sees the
 * tracker in costume. Fixed dates are written as "MM-DD"; a range may cross the
 * year boundary (12-01 → 01-02). Dates that move every year (Noblegarden, Lunar
 * Festival) are written by hand as "YYYY-MM-DD" rather than computed, and simply
 * stop firing once their years run out.
 */

export type SeasonalEventId = "winterVeil" | "hallowsEnd" | "noblegarden";

export interface SeasonalEvent {
  id: SeasonalEventId;
  /** Inclusive start: "MM-DD", or "YYYY-MM-DD" for a one-off year. */
  from: string;
  /** Inclusive end, same format as `from`. */
  to: string;
  /** Higher wins when two events overlap on the same day. */
  priority: number;
}

export const SEASONAL_EVENTS: readonly SeasonalEvent[] = [
  // Feast of Winter Veil runs Dec 15 – Jan 2 in-game; we start with the month
  // so the hat is on for the whole raid month of December.
  { id: "winterVeil", from: "12-01", to: "01-02", priority: 10 },
  // Hallow's End: Oct 18 – Nov 1, as in-game.
  { id: "hallowsEnd", from: "10-18", to: "11-01", priority: 10 },
  // Noblegarden follows Easter, so it moves: one week from Easter Monday,
  // written by hand per year. Add the next year when these run out.
  { id: "noblegarden", from: "2026-04-06", to: "2026-04-13", priority: 10 },
  { id: "noblegarden", from: "2027-03-29", to: "2027-04-05", priority: 10 },
  { id: "noblegarden", from: "2028-04-17", to: "2028-04-24", priority: 10 },
];

const EVENT_IDS = new Set<string>(SEASONAL_EVENTS.map((e) => e.id));

const pad = (n: number) => String(n).padStart(2, "0");

/** "YYYY-MM-DD" in local time — the guild's clock, not UTC. */
const toIsoDay = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const isInRange = (date: Date, from: string, to: string): boolean => {
  const day = toIsoDay(date);
  const absolute = from.length === 10;
  if (absolute) return day >= from && day <= to;

  const mmdd = day.slice(5);
  // A range that wraps the year (12-01 → 01-02) is two ranges glued together.
  return from <= to
    ? mmdd >= from && mmdd <= to
    : mmdd >= from || mmdd <= to;
};

/**
 * The event active on `date`, or null. `override` (from the URL) forces one by
 * id regardless of the calendar, and "none" forces the plain app.
 */
export const getActiveEvent = (
  date: Date = new Date(),
  override: string | null = null
): SeasonalEvent | null => {
  if (override === "none") return null;
  if (override && EVENT_IDS.has(override)) {
    return SEASONAL_EVENTS.find((e) => e.id === override) ?? null;
  }

  return (
    SEASONAL_EVENTS.filter((e) => isInRange(date, e.from, e.to)).sort(
      (a, b) => b.priority - a.priority
    )[0] ?? null
  );
};

/**
 * `?season=<id>` lets anyone preview a theme without touching the PC's clock.
 * The app routes with HashRouter, so the parameter may sit before the hash
 * (`/?season=winterVeil#/statistics`) or after it (`/#/statistics?season=…`);
 * both are accepted. `?season=none` previews the plain app in December.
 */
export const readSeasonOverride = (): string | null => {
  if (typeof window === "undefined") return null;
  const fromSearch = new URLSearchParams(window.location.search).get("season");
  if (fromSearch) return fromSearch;

  const hashQuery = window.location.hash.split("?")[1];
  return hashQuery ? new URLSearchParams(hashQuery).get("season") : null;
};
