import type { Metric, MetricId } from "@/types/analytics";
import { HISTORY } from "./overview.ts";

const current = HISTORY[HISTORY.length - 1];
const previous = HISTORY[HISTORY.length - 2];
const comparison = `${previous.month.slice(0, 3)} 1 – ${Number(previous.end.slice(-2))}`;

function metric(id: MetricId): Metric {
  const value = current[id];
  const baseline = previous[id];
  return {
    id,
    value,
    change: baseline ? (value - baseline) / baseline : 0,
    comparison,
    trend: HISTORY.map((month) => ({ value: month[id] })),
  };
}

export const OVERVIEW_METRICS = (
  ["revenue", "users", "conversion", "churn"] as const
).map(metric);
export const CUSTOMER_METRICS = (
  ["customers", "subscriptions", "trials", "atRisk"] as const
).map(metric);
