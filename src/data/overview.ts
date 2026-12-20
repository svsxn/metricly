import type { Channel, DataPoint } from "@/types/analytics";
import type { Customer, CustomerEvent } from "@/types/customers";
import {
  CUSTOMERS,
  breakdown,
  customersAt,
  type Account,
} from "./customers.ts";
import { CHANNEL_NAMES, PRICES } from "./catalog.ts";
import { daysIn, shift, type Period } from "./periods.ts";
import { reportMetrics } from "./stats.ts";

// Accumulate changes once per account instead of copying the directory for every day.
export function dailyPoints(range: Period): DataPoint[] {
  const start = Date.parse(range.from);
  const points = Array.from({ length: daysIn(range) }, (_, i) => ({
    date: shift(range.from, i),
    users: 0,
    revenue: 0,
  }));
  function change(date: string | null, users: number, revenue: number) {
    if (!date || date > range.to) return;
    const i =
      date <= range.from
        ? 0
        : (Date.parse(date) - start) / 86400000;
    points[i].users += users;
    points[i].revenue += revenue;
  }
  for (const { joined, activated, canceled, seats, plan } of CUSTOMERS) {
    change(joined, seats, 0);
    change(activated, 0, PRICES[plan]);
    change(canceled, -seats, -PRICES[plan]);
  }
  for (let i = 1; i < points.length; i++) {
    points[i].users += points[i - 1].users;
    points[i].revenue += points[i - 1].revenue;
  }
  return points;
}

function acquisition(customers: readonly Customer[]): Channel[] {
  return (Object.keys(CHANNEL_NAMES) as Channel["id"][]).map((id) => {
    const accounts = customers.filter((c) => c.channel === id);
    return {
      id,
      name: CHANNEL_NAMES[id],
      accounts: accounts.length,
      subscriptions: accounts.filter((c) => c.status === "Active").length,
      revenue: accounts.reduce((total, c) => total + c.mrr, 0),
      amount: accounts.reduce((total, c) => total + c.activeUsers, 0),
    };
  });
}

// Seed the most recent demo activity, then derive earlier events from real
// lifecycle boundaries so future conversions cannot appear in a past report.
const featured: Record<string, [CustomerEvent["type"], number]> = {
  "maya-chen": ["user", 2],
  "acme-inc": ["subscription", 25],
  "forma-studio": ["payment", 53],
  "northline-creative": ["plan", 86],
  "rowan-design-co": ["trial", 180],
  "orbit-works": ["subscription", 278],
};

function eventsDuring({ from, to }: Period) {
  const events: CustomerEvent[] = [];
  const close = Date.parse(to);
  function add(
    account: Account,
    type: CustomerEvent["type"],
    date: string,
    minutes: number,
  ) {
    if (date < from || date > to) return;
    const { plan, name, id } = account;
    const descriptions = {
      user: "signed up",
      subscription: `started a ${plan} subscription`,
      payment: `paid $${PRICES[plan]} for ${plan}`,
      plan: `upgraded to ${plan}`,
      trial: `started a ${plan} trial`,
      cancellation: `canceled ${plan}`,
    };
    events.push({
      id: `${id}-${type}`,
      customerId: id,
      customer: name,
      type,
      description: descriptions[type],
      minutesAgo: (close - Date.parse(date)) / 60000 + minutes,
    });
  }
  CUSTOMERS.forEach((account) => {
    const { joined, activated, canceled, id } = account;
    if (joined > to) return;
    if (featured[id]) {
      const [type, minutes] = featured[id];
      add(account, type, joined, minutes);
      return;
    }
    const minutes = account.eventMinute;
    if (joined !== activated) add(account, "trial", joined, minutes);
    if (activated) add(account, "subscription", activated, minutes);
    if (canceled) add(account, "cancellation", canceled, minutes);
  });
  return events.sort((a, b) => a.minutesAgo - b.minutesAgo);
}

export function createReport(range: Period) {
  const accounts = customersAt(range.to);
  const metrics = reportMetrics(range, accounts);
  const events = eventsDuring(range);
  return {
    range,
    accounts,
    metrics,
    events,
    channels: acquisition(accounts),
    points: dailyPoints(range),
    recent: accounts.filter((c) => c.joined >= range.from),
    ...breakdown(accounts),
  };
}
export type Report = ReturnType<typeof createReport>;
