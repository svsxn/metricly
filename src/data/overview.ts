import type { Activity, Channel, MonthlyMetrics } from "@/types/analytics";

export const CHANNELS: Channel[] = [
  { id: "direct", name: "Direct", amount: 2892 },
  { id: "search", name: "Google Search", amount: 2310 },
  { id: "referral", name: "Referral", amount: 1640 },
  { id: "social", name: "Social Media", amount: 1120 },
  { id: "email", name: "Email", amount: 530 },
];

export const ACTIVE_USERS = CHANNELS.reduce(
  (sum, channel) => sum + channel.amount,
  0,
);
export const MONTHLY_REVENUE = 24820;

export const MONTHLY_METRICS: MonthlyMetrics[] = [
  { month: "June", revenue: 12400, users: 4130 },
  { month: "July", revenue: 15100, users: 4860 },
  { month: "August", revenue: 9800, users: 4215 },
  { month: "September", revenue: 18600, users: 5032 },
  { month: "October", revenue: 22400, users: 6120 },
  { month: "November", revenue: 14200, users: 5703 },
  { month: "December", revenue: 19500, users: 6623 },
  { month: "January", revenue: 11200, users: 5412 },
  { month: "February", revenue: 16800, users: 6315 },
  { month: "March", revenue: 21300, users: 7089 },
  { month: "April", revenue: 20963, users: 7172 },
  { month: "May", revenue: MONTHLY_REVENUE, users: ACTIVE_USERS },
];

export const ACTIVITIES: Activity[] = [
  {
    id: "activity-user",
    type: "user",
    description: "jessica@example.com",
    minutesAgo: 2,
  },
  {
    id: "activity-subscription",
    type: "subscription",
    description: "Pro Plan - $29/month",
    minutesAgo: 15,
  },
  {
    id: "activity-payment",
    type: "payment",
    description: "$129 from Acme Inc.",
    minutesAgo: 60,
  },
  {
    id: "activity-plan",
    type: "plan",
    description: "john@example.com upgraded to Business",
    minutesAgo: 180,
  },
  {
    id: "activity-trial",
    type: "trial",
    description: "marketing@launchapp.dev trial ends in 2 days",
    minutesAgo: 300,
  },
];
