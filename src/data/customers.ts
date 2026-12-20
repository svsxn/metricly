import type { Customer } from "@/types/customers";
import type { Channel } from "@/types/analytics";

import { PRICES, REPORT_END } from "./catalog.ts";

const day = 86400000;
const end = Date.parse(REPORT_END);

function daysAgo(days: number) {
  return new Date(end - days * day).toISOString().slice(0, 10);
}

// Lifecycle dates allow past month-end totals to be reconstructed even for
// accounts that subsequently converted or canceled.
export type Account = Customer & {
  seats: number;
  eventMinute: number;
  activated: string | null;
  canceled: string | null;
};

const prefixes =
  `Alder Alpine Amber Anchor Apollo Arbor Atlas Bay Beacon Birch Bloom Blue Brook Canyon Cedar Cirrus Clear Cloud Coast Coral Cove Delta Drift Echo Elm Ember Field Flint Forest Fox Frost Glen Harbor Hazel Indigo Juniper Lake Laurel Lime Linden Maple Meadow Mesa Moss Nova Oak Ocean Olive Opal Orchard Peak Pine Quartz River Sage Silver Sky Snow Solar Summit Terra Willow`.split(
    " ",
  );
const suffixes =
  `Advisors Analytics Architecture Atelier Audio Capital Collective Consulting Creative Data Design Digital Dynamics Engineering Finance Foods Goods Health Industries Labs Logistics Market Media Networks Operations Partners Projects Research Retail Software Solutions Spaces Studio Systems Technologies Travel Ventures Visuals Works Workshop`.split(
    " ",
  );

// Stable sample identities for both the activity feeds and the newest rows.
const recent = [
  ["Maya Chen", "Pro", "Trial", 2, 4, "search"],
  ["Acme Inc.", "Business", "Active", 18, 38, "direct"],
  ["Forma Studio", "Pro", "Active", 47, 21, "referral"],
  ["Northline Creative", "Pro", "Active", 65, 16, "social"],
  ["Rowan Design Co.", "Pro", "Trial", 165, 12, "email"],
  ["Orbit Works", "Business", "Active", 242, 56, "search"],
] as const;

function createAccounts(): Account[] {
  // A local, repeatable sequence keeps SSR, hydration and reloads in sync.
  let seed = 872;
  function sample(limit: number) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed / 2147483647) * limit);
  }

  const accounts: Account[] = [];
  function add(
    name: string,
    plan: Customer["plan"],
    channel: Channel["id"],
    age: number,
    activationAge: number | null,
    cancelAge: number | null,
    minutes: number,
    usage: number,
  ) {
    const status =
      cancelAge !== null
        ? "Canceled"
        : activationAge === null
          ? "Trial"
          : "Active";
    const id = name.toLowerCase().replace(/\./g, "").replaceAll(" ", "-");
    const activeUsers =
      plan === "Business"
        ? 16 + sample(55)
        : plan === "Pro"
          ? 2 + sample(8)
          : 1 + sample(2);
    const eventMinute = 300 + ((accounts.length * 61) % 1100);
    const lastEventAge = cancelAge ?? activationAge ?? age;
    accounts.push({
      eventMinute,
      id,
      name,
      email: `${id}@example.com`,
      plan,
      status,
      channel,
      joined: daysAgo(age),
      activated: activationAge === null ? null : daysAgo(activationAge),
      canceled: cancelAge === null ? null : daysAgo(cancelAge),
      mrr: status === "Active" ? PRICES[plan] : 0,
      lastActiveMinutesAgo: Math.min(
        minutes,
        lastEventAge * 1440 + eventMinute,
      ),
      usage: usage / 100,
      seats: activeUsers,
      activeUsers: status === "Canceled" ? 0 : activeUsers,
    });
  }

  for (const [name, plan, status, minutes, usage, channel] of recent) {
    add(
      name,
      plan,
      channel,
      0,
      status === "Trial" ? null : 0,
      null,
      minutes,
      usage,
    );
  }

  // New signups per month, newest first. The opening cohort predates the charts.
  const signups = [238, 187, 142, 161, 143, 91, 124, 134, 87, 108, 106, 83];
  const date = new Date(end);
  let index = 0;
  function generate(age: number) {
    // Visit each pair once in a mixed order, keeping names and emails unique.
    const pair = (index++ * 947) % (prefixes.length * suffixes.length);
    const name =
      prefixes[Math.floor(pair / suffixes.length)] +
      " " +
      suffixes[pair % suffixes.length];
    const tier = sample(100);
    const plan = tier < 2 ? "Business" : tier < 37 ? "Pro" : "Basic";
    const source = sample(100);
    const channel =
      source < 34
        ? "direct"
        : source < 61
          ? "search"
          : source < 80
            ? "referral"
            : source < 93
              ? "social"
              : "email";
    const trialDays = sample(4) === 0 ? 0 : 14;
    const activationAge = age < trialDays ? null : age - trialDays;
    const cancelAge =
      activationAge !== null && activationAge > 30 && sample(100) < 17
        ? sample(activationAge - 30)
        : null;
    const minutes =
      cancelAge !== null
        ? cancelAge * 1440 + sample(1440)
        : sample(100) < 5 && age >= 15
          ? (14 + sample(Math.min(age - 13, 15))) * 1440
          : sample(Math.min(age + 1, 7) * 1440);
    const usage =
      cancelAge !== null
        ? 0
        : minutes >= 14 * 1440
          ? sample(15)
          : 5 + sample(93);
    add(name, plan, channel, age, activationAge, cancelAge, minutes, usage);
  }
  for (const [offset, count] of signups.entries()) {
    const monthEnd = Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth() - offset + 1,
      0,
    );
    const lastDay = new Date(monthEnd).getUTCDate();
    // Reserve the final day for the named accounts above.
    const reserved = offset === 0 ? recent.length : 0;
    for (let i = reserved; i < count; i++) {
      const firstAge = (end - monthEnd) / day + (offset === 0 ? 1 : 0);
      generate(firstAge + sample(lastDay - (offset === 0 ? 1 : 0)));
    }
  }
  for (let i = 0; i < 882; i++) generate(365 + sample(730));
  return accounts.sort((a, b) => b.joined.localeCompare(a.joined));
}

export const CUSTOMERS = createAccounts();
export const TOTAL_CUSTOMERS = CUSTOMERS.length;

// Each report samples several closing dates. Parse the fixed lifecycle only
// once, keeping the numeric timestamps separate from the public records.
const history = CUSTOMERS.map((account) => ({
  account,
  joined: Date.parse(account.joined),
  activated: account.activated ? Date.parse(account.activated) : Infinity,
  canceled: account.canceled ? Date.parse(account.canceled) : Infinity,
}));

export function breakdown(customers: readonly Customer[]) {
  const plans = { Basic: 0, Pro: 0, Business: 0 };
  const statuses = { Active: 0, Trial: 0, Canceled: 0 };
  for (const customer of customers) {
    plans[customer.plan]++;
    statuses[customer.status]++;
  }
  return { plans, statuses };
}

// Keep known activity when looking back. For dates before the recorded last
// session, simulate earlier sessions on a stable per-account cadence.
export function customersAt(date: string): readonly Customer[] {
  if (date === REPORT_END) return CUSTOMERS;
  const close = Date.parse(date);
  const offset = (end - close) / 60000;
  return history.filter((entry) => entry.joined <= close).map(
    ({ account, joined, activated, canceled: cancellation }) => {
      const canceled = cancellation <= close;
      const paid = activated <= close;
      const status = canceled ? "Canceled" : paid ? "Active" : "Trial";
      const index = account.seats + account.id.length;
      const cadence = (index % 9 === 0 ? 21 : 1 + (index % 7)) * 1440;
      const elapsed = account.lastActiveMinutesAgo - offset;
      const lastEventDate = canceled ? cancellation : paid ? activated : joined;
      const lastEvent = (close - lastEventDate) / 60000 + account.eventMinute;
      const lastActiveMinutesAgo = Math.min(
        lastEvent,
        elapsed >= 0 ? elapsed : ((elapsed % cadence) + cadence) % cadence,
      );
      // Only cancellation clears the recorded usage. Estimate the earlier
      // usage of those accounts, preserving real zeros on all other plans.
      const usage = account.canceled ? 0.4 : account.usage;
      return {
        id: account.id,
        name: account.name,
        email: account.email,
        joined: account.joined,
        plan: account.plan,
        channel: account.channel,
        status,
        lastActiveMinutesAgo,
        activeUsers: canceled ? 0 : account.seats,
        mrr: status === "Active" ? PRICES[account.plan] : 0,
        usage: canceled
          ? 0
          : Math.min(usage, ((close - joined) / day + 1) / 14),
      };
    },
  );
}
