import type { Metric } from "@/types/analytics";
import { TOTAL_CUSTOMERS } from "./customers";
import { ACTIVE_USERS, MONTHLY_REVENUE } from "./overview";

// Shared sample comparison until each metric has its own historical data.
const sampleComparison = {
  change: 0.184,
  comparison: "Apr 1 - Apr 30",
  trend: [12, 14, 13, 17, 15, 21, 19, 24].map((value) => ({ value })),
};

export const OVERVIEW_METRICS: Metric[] = [
  { id: "revenue", value: MONTHLY_REVENUE, ...sampleComparison },
  { id: "users", value: ACTIVE_USERS, ...sampleComparison },
  { id: "conversion", value: 0.0684, ...sampleComparison },
  { id: "churn", value: 0.023, ...sampleComparison },
];

export const CUSTOMER_METRICS: Metric[] = [
  { id: "customers", value: TOTAL_CUSTOMERS, ...sampleComparison },
  { id: "subscriptions", value: 1924, ...sampleComparison },
  { id: "trials", value: 312, ...sampleComparison },
  { id: "atRisk", value: 86, ...sampleComparison },
];
