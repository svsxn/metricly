import type { Metric, MetricId } from "@/types/analytics";
import { isAtRisk } from "./catalog.ts";
import { CUSTOMERS, customersAt } from "./customers.ts";
import {
  daysIn,
  previousPeriod,
  shortPeriod,
  shift,
  type Period,
} from "./periods.ts";

type Totals = Record<MetricId, number>;

// Simulated visits per calendar month, January through December.
// Differences of cumulative counts keep partial-month ranges additive.
const visits = [
  1512, 1468, 1630, 1792, 1748, 1826, 1954, 2083, 2358, 2466, 2894, 1420,
];
function traffic({ from, to }: Period) {
  const date = new Date(from);
  const close = Date.parse(to);
  let count = 0;
  while (date.getTime() <= close) {
    const month = date.getUTCMonth();
    const length = new Date(
      Date.UTC(date.getUTCFullYear(), month + 1, 0),
    ).getUTCDate();
    const start = date.getUTCDate() - 1;
    const last = Math.min(
      length,
      start + 1 + (close - date.getTime()) / 86400000,
    );
    count +=
      Math.floor((last * visits[month]) / length) -
      Math.floor((start * visits[month]) / length);
    date.setUTCMonth(month + 1, 1);
  }
  return count;
}

function totals(range: Period, customers = customersAt(range.to)): Totals {
  const { from, to } = range;
  let revenue = 0,
    users = 0,
    subscriptions = 0,
    trials = 0,
    atRisk = 0;
  for (const customer of customers) {
    revenue += customer.mrr;
    users += customer.activeUsers;
    if (customer.status === "Active") subscriptions++;
    if (customer.status === "Trial") trials++;
    if (isAtRisk(customer)) atRisk++;
  }
  let opening = 0,
    lost = 0,
    conversions = 0;
  for (const { activated, canceled } of CUSTOMERS) {
    if (!activated || activated > to || (canceled && canceled < from)) continue;
    if (activated >= from) conversions++;
    else {
      opening++;
      if (canceled && canceled <= to) lost++;
    }
  }
  return {
    revenue,
    users,
    customers: customers.length,
    subscriptions,
    trials,
    atRisk,
    conversion: conversions / traffic(range),
    churn: opening ? lost / opening : 0,
  };
}

export function reportMetrics(
  range: Period,
  customers: ReturnType<typeof customersAt>,
) {
  const previous = previousPeriod(range);
  const baseline = totals(previous);
  const current = totals(range, customers);
  const days = daysIn(range);
  // Slide both boundaries between the periods so rates never compare a
  // partial first day with an entire month. Calendar months can differ in length.
  const steps = Math.min(11, days);
  const previousDays = daysIn(previous);
  const history = Array.from({ length: steps + 1 }, (_, i) => {
    if (i === 0) return baseline;
    if (i === steps) return current;
    return totals({
      from: shift(previous.from, Math.round((previousDays * i) / steps)),
      to: shift(previous.to, Math.round((days * i) / steps)),
    });
  });
  const comparison = days === 365 ? "prior year" : shortPeriod(previous);
  const metric = (id: MetricId): Metric => ({
    id,
    value: current[id],
    change: baseline[id] ? (current[id] - baseline[id]) / baseline[id] : null,
    comparison,
    trend: history.map((row) => ({ value: row[id] })),
  });
  return {
    current,
    previous,
    baseline,
    overview: (["revenue", "users", "conversion", "churn"] as const).map(
      metric,
    ),
    customers: (
      ["customers", "subscriptions", "trials", "atRisk"] as const
    ).map(metric),
  };
}
