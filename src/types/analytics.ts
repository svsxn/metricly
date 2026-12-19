export type Activity = {
  id: string;
  customerId: string;
  type: "user" | "subscription" | "payment" | "plan" | "trial";
  description: string;
  minutesAgo: number;
};

export type Channel = {
  id: "direct" | "search" | "referral" | "social" | "email";
  name: string;
  amount: number;
};

export type MonthlyMetrics = {
  month: string;
  revenue: number;
  users: number;
};

export type Series = Exclude<keyof MonthlyMetrics, "month">;

export type MetricId =
  | "revenue"
  | "users"
  | "conversion"
  | "churn"
  | "customers"
  | "subscriptions"
  | "trials"
  | "atRisk";

export type Metric = {
  id: MetricId;
  value: number;
  change: number;
  comparison: string;
  trend: { value: number }[];
};
