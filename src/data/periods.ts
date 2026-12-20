import { REPORT_START, REPORT_END } from "./catalog.ts";
import type { DataPoint } from "@/types/analytics";

export type Period = { from: string; to: string };
export type Interval = "Daily" | "Weekly" | "Monthly" | "Yearly";

export const DEFAULT_PERIOD: Period = {
  from: REPORT_END.slice(0, 8) + "01",
  to: REPORT_END,
};
const day = 86400000;
// Activity is measured backwards from 23:59 UTC on the last report day.
export function activityTimestamp(close: string, minutesAgo: number) {
  return new Date(Date.parse(close) + day - (minutesAgo + 1) * 60000).toISOString();
}

export const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
export const shift = (date: string, days: number) =>
  iso(Date.parse(date) + days * day);
export const daysIn = ({ from, to }: Period) =>
  1 + (Date.parse(to) - Date.parse(from)) / day;

export const presets: Record<string, Period> = {
  "Last 7 days": { from: shift(REPORT_END, -6), to: REPORT_END },
  "Last 30 days": { from: shift(REPORT_END, -29), to: REPORT_END },
  "Last 90 days": { from: shift(REPORT_END, -89), to: REPORT_END },
  "Last 12 months": { from: REPORT_START, to: REPORT_END },
};

export function previousPeriod(range: Period): Period {
  const to = shift(range.from, -1);
  // Whole months compare to whole months, even across February.
  if (range.from.endsWith("-01") && shift(range.to, 1).endsWith("-01")) {
    const start = new Date(range.from);
    const finish = new Date(range.to);
    const months =
      (finish.getUTCFullYear() - start.getUTCFullYear()) * 12 +
      finish.getUTCMonth() -
      start.getUTCMonth() +
      1;
    return {
      from: iso(
        Date.UTC(start.getUTCFullYear(), start.getUTCMonth() - months, 1),
      ),
      to,
    };
  }
  return { from: shift(range.from, -daysIn(range)), to };
}

const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
export function periodSummary(range: Period) {
  const { from, to } = range;
  if (from.slice(0, 4) === to.slice(0, 4)) return shortPeriod(range);
  const endpoint = (date: string) =>
    `${shortDate.format(new Date(date))}, ${date.slice(0, 4)}`;
  return `${endpoint(from)} – ${endpoint(to)}`;
}

export function shortPeriod({ from, to }: Period) {
  const first = shortDate.format(new Date(from));
  if (from === to) return first;
  const last =
    from.slice(0, 7) === to.slice(0, 7)
      ? Number(to.slice(-2))
      : shortDate.format(new Date(to));
  return `${first} – ${last}`;
}

export function defaultInterval(range: Period): Interval {
  const days = daysIn(range);
  return days <= 45 ? "Daily" : days <= 120 ? "Weekly" : "Monthly";
}

// Both plotted values are balances. Keep each bucket's last observation,
// including the closing balance of the final partial week, month or year.
export function groupPoints(
  points: DataPoint[],
  interval: Interval,
): DataPoint[] {
  if (interval === "Daily") return points;
  return points.filter(({ date }, i) => {
    const next = points[i + 1];
    if (!next) return true;
    if (interval === "Weekly") return i % 7 === 6;
    const length = interval === "Monthly" ? 7 : 4;
    return date.slice(0, length) !== next.date.slice(0, length);
  });
}
