export type Activity = {
  id: string;
  customerId: string;
  type: "user" | "subscription" | "payment" | "plan" | "trial" | "cancellation";
  description: string;
  minutesAgo: number;
};

export type Channel = {
  id: "direct" | "search" | "referral" | "social" | "email";
  name: string;
  amount: number;
  accounts: number;
  subscriptions: number;
  revenue: number;
};

export type DataPoint = {
  date: string;
  revenue: number;
  users: number;
};

export type Series = "revenue" | "users";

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
  change: number | null;
  comparison: string;
  trend: { value: number }[];
};
