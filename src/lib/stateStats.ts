// Figures derived from src/data/states.ts so headline copy (homepage tiles,
// compare page, titles) can never drift from the per-state data again.
// Everything here is computed at build time; pages are static, so a redeploy
// after a data change (or after Jan 1, for DATA_YEAR) refreshes them.

import { states } from "@/data/states";

/** The year the site was built. Pages are static, so this rolls over on the
 *  first deploy after January 1. Only flip it by redeploying once that
 *  year's state figures have been verified. */
export const DATA_YEAR = new Date().getFullYear();

const byWeekly = [...states].sort(
  (a, b) => a.maxWeeklyBenefit - b.maxWeeklyBenefit
);
export const lowestWeekly = byWeekly[0];
export const highestWeekly = byWeekly[byWeekly.length - 1];

export const minWeeks = Math.min(...states.map((s) => s.maxWeeks));
export const maxWeeks = Math.max(...states.map((s) => s.maxWeeks));

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const joinNames = (names: string[]) =>
  names.length < 2
    ? names.join("")
    : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

/** States with no unpaid waiting week, e.g. "Connecticut, Iowa and Nevada". */
export const noWaitingWeekStates = states.filter((s) => !s.waitingWeek);
export const noWaitingWeekList = joinNames(
  noWaitingWeekStates.map((s) => s.name)
);

/** Plain-English list of states paying fewer than 26 weeks, grouped by
 *  duration, e.g. "12 in Arkansas and Florida; 16 in Iowa". */
export function shorterDurationSummary(): string {
  const groups = new Map<number, string[]>();
  for (const s of states) {
    if (s.maxWeeks >= 26) continue;
    groups.set(s.maxWeeks, [...(groups.get(s.maxWeeks) ?? []), s.name]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a - b)
    .map(([weeks, names]) => `${weeks} in ${joinNames(names)}`)
    .join("; ");
}
