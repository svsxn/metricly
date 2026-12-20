import type { Report } from "@/data/overview";
import type { Customer } from "@/types/customers";
import { CHANNEL_NAMES, isAtRisk } from "../data/catalog.ts";
import { activityTimestamp } from "../data/periods.ts";

type Field = string | number;
const percentage = (ratio: number) => Number((ratio * 100).toFixed(2));

function escapeCell(value: Field) {
  if (typeof value === "number") return String(value);
  // Keep spreadsheet readers from interpreting customer text as formulas.
  const text = /^\s*[=+@-]/.test(value) ? "'" + value : value;
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export function csv(rows: Field[][]) {
  return rows.map((row) => row.map(escapeCell).join(",")).join("\r\n") + "\r\n";
}

export function customerCsv(accounts: readonly Customer[], asOf: string) {
  return csv([
    [
      "As of",
      "Customer",
      "Email",
      "Plan",
      "Status",
      "At risk",
      "MRR (USD)",
      "Usage (%)",
      "Joined",
      "Minutes since activity",
      "Active users",
      "Channel",
    ],
    ...accounts.map((c) => [
      asOf,
      c.name,
      c.email,
      c.plan,
      c.status,
      isAtRisk(c) ? "Yes" : "No",
      c.mrr,
      percentage(c.usage),
      c.joined,
      c.lastActiveMinutesAgo,
      c.activeUsers,
      CHANNEL_NAMES[c.channel],
    ]),
  ]);
}

export function summaryCsv({ range, metrics }: Report) {
  const values = (
    period: Report["range"],
    row: Report["metrics"]["current"],
  ) => [
    period.from,
    period.to,
    row.revenue,
    row.users,
    percentage(row.conversion),
    percentage(row.churn),
    row.customers,
    row.subscriptions,
    row.trials,
    row.atRisk,
  ];
  return csv([
    [
      "Start",
      "End",
      "MRR (USD)",
      "Active users",
      "Conversion (%)",
      "Churn (%)",
      "Customers",
      "Active subscriptions",
      "Trials",
      "At risk",
    ],
    values(range, metrics.current),
    values(metrics.previous, metrics.baseline),
  ]);
}

export function dailyCsv({ points }: Report) {
  return csv([
    ["Date", "MRR (USD)", "Active users"],
    ...points.map((p) => [p.date, p.revenue, p.users]),
  ]);
}

export function activityCsv({ range, events }: Report) {
  return csv([
    ["Time (UTC)", "Customer", "Event"],
    ...events.map((e) => [
      activityTimestamp(range.to, e.minutesAgo),
      e.customer,
      e.description,
    ]),
  ]);
}

export function channelCsv({ range, channels }: Report) {
  return csv([
    [
      "As of",
      "Channel",
      "Active users",
      "Customers",
      "Active subscriptions",
      "MRR (USD)",
    ],
    ...channels.map((c) => [
      range.to,
      c.name,
      c.amount,
      c.accounts,
      c.subscriptions,
      c.revenue,
    ]),
  ]);
}
