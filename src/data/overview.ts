import type {
  Activity,
  Channel,
  MetricId,
  MonthlyMetrics,
} from "@/types/analytics";
import type { CustomerEvent } from "@/types/customers";
import { CUSTOMERS } from "./customers.ts";
import { CHANNEL_NAMES, PRICES, REPORT_END, isAtRisk } from "./catalog.ts";

export const CHANNELS: Channel[] = (
  Object.keys(CHANNEL_NAMES) as Channel["id"][]
).map((id) => ({
  id,
  name: CHANNEL_NAMES[id],
  amount: CUSTOMERS.reduce(
    (total, account) =>
      total + (account.channel === id ? account.activeUsers : 0),
    0,
  ),
}));

export const ACTIVE_USERS = CHANNELS.reduce(
  (sum, channel) => sum + channel.amount,
  0,
);
export const MONTHLY_REVENUE = CUSTOMERS.reduce(
  (sum, account) => sum + account.mrr,
  0,
);

// Visits, monthly active users and inactivity counts are usage telemetry.
// Subscription counts and revenue come from each account's lifecycle dates.
const telemetry = [
  { visits: 1420, users: 3140, atRisk: 51 },
  { visits: 1512, users: 3530, atRisk: 47 },
  { visits: 1468, users: 3402, atRisk: 59 },
  { visits: 1630, users: 3948, atRisk: 54 },
  { visits: 1792, users: 4213, atRisk: 68 },
  { visits: 1748, users: 4690, atRisk: 63 },
  { visits: 1826, users: 5026, atRisk: 77 },
  { visits: 1954, users: 4820, atRisk: 82 },
  { visits: 2083, users: 5781, atRisk: 73 },
  { visits: 2358, users: 6314, atRisk: 97 },
  { visits: 2466, users: 6850, atRisk: 108 },
  {
    visits: 2894,
    users: ACTIVE_USERS,
    atRisk: CUSTOMERS.filter(isAtRisk).length,
  },
];

type Snapshot = Record<MetricId, number> & { month: string; end: string };
const anchor = new Date(REPORT_END);

export const HISTORY: Snapshot[] = telemetry.map(
  ({ visits, users, atRisk }, i) => {
    const monthIndex = anchor.getUTCMonth() + i + 1 - telemetry.length;
    const close = new Date(
      Date.UTC(anchor.getUTCFullYear(), monthIndex + 1, 0),
    );
    const end = close.toISOString().slice(0, 10);
    const start = end.slice(0, 8) + "01";
    const month = close.toLocaleString("en-US", {
      month: "long",
      timeZone: "UTC",
    });
    let customers = 0,
      subscriptions = 0,
      trials = 0,
      revenue = 0,
      opening = 0,
      lost = 0,
      conversions = 0;
    for (const account of CUSTOMERS) {
      if (account.joined > end) continue;
      customers++;
      if (!account.activated || account.activated > end) {
        trials++;
        continue;
      }
      if (account.canceled && account.canceled < start) continue;
      if (account.activated < start) opening++;
      else conversions++;
      if (account.canceled && account.canceled <= end) {
        if (account.activated < start) lost++;
        continue;
      }
      subscriptions++;
      revenue += PRICES[account.plan];
    }
    return {
      month,
      end,
      customers,
      subscriptions,
      trials,
      atRisk,
      revenue,
      users,
      conversion: conversions / visits,
      churn: opening ? lost / opening : 0,
    };
  },
);

export const MONTHLY_METRICS: MonthlyMetrics[] = HISTORY.map(
  ({ month, revenue, users }) => ({ month, revenue, users }),
);

// Both feeds reference the same transactions. Amounts and plans follow the directory.
function event(
  id: string,
  type: Activity["type"],
  minutesAgo: number,
): CustomerEvent {
  const account = CUSTOMERS.find((account) => account.id === id);
  if (!account) throw new Error(`Missing demo account: ${id}`);
  const descriptions = {
    user: "signed up",
    subscription: `started a ${account.plan} subscription`,
    payment: `paid $${account.mrr} for ${account.plan}`,
    plan: `upgraded to ${account.plan}`,
    trial: `started a ${account.plan} trial`,
  };
  return {
    id: `${id}-${type}`,
    customerId: id,
    customer: account.name,
    type,
    description: descriptions[type],
    minutesAgo,
  };
}

export const CUSTOMER_EVENTS = [
  event("maya-chen", "user", 2),
  event("acme-inc", "subscription", 25),
  event("forma-studio", "payment", 53),
  event("northline-creative", "plan", 86),
  event("rowan-design-co", "trial", 180),
];
export const ACTIVITIES: Activity[] = CUSTOMER_EVENTS.map(
  ({ id, type, customerId, customer, description, minutesAgo }) => ({
    id,
    type,
    customerId,
    minutesAgo,
    description: `${customer} ${description}`,
  }),
);
