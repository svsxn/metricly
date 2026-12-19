import type { Customer, CustomerEvent } from "@/types/customers";

// The demo supplies the first page of a larger directory.
export const TOTAL_CUSTOMERS = 2486;
export const PAGE_SIZE = 6;

export const CUSTOMERS: Customer[] = [
  {
    id: "acme-inc",
    name: "Acme Inc.",
    email: "billing@acme.com",
    plan: "Business",
    status: "Active",
    mrr: 499,
    joined: "2026-05-29",
    usage: 0,
    lastActiveMinutesAgo: 120,
  },
  {
    id: "john-doe",
    name: "John Doe",
    email: "john@example.com",
    plan: "Pro",
    status: "Active",
    mrr: 29,
    joined: "2026-05-28",
    usage: 0,
    lastActiveMinutesAgo: 120,
  },
  {
    id: "software-house",
    name: "Software House",
    email: "hello@softwarehouse.io",
    plan: "Pro",
    status: "Trial",
    mrr: 29,
    joined: "2026-05-26",
    usage: 0,
    lastActiveMinutesAgo: 120,
  },
  {
    id: "marketing-group",
    name: "Marketing Group",
    email: "team@marketinggroup.com",
    plan: "Business",
    status: "Active",
    mrr: 499,
    joined: "2026-05-24",
    usage: 0,
    lastActiveMinutesAgo: 120,
  },
  {
    id: "tech-corp",
    name: "Tech Corp",
    email: "contact@techcorp.com",
    plan: "Basic",
    status: "Canceled",
    mrr: 0,
    joined: "2026-05-20",
    usage: 0,
    lastActiveMinutesAgo: 120,
  },
  {
    id: "launch-app",
    name: "Launch App",
    email: "hi@launchapp.dev",
    plan: "Pro",
    status: "Active",
    mrr: 29,
    joined: "2026-05-18",
    usage: 0,
    lastActiveMinutesAgo: 120,
  },
];

export const CUSTOMER_EVENTS: CustomerEvent[] = [
  {
    id: "acme-upgrade",
    customer: "Acme Inc.",
    description: "upgraded to Business plan",
    minutesAgo: 120,
  },
  {
    id: "john-subscription",
    customer: "John Doe",
    description: "started a Pro subscription",
    minutesAgo: 180,
  },
  {
    id: "software-trial",
    customer: "Software House",
    description: "started a Pro trial",
    minutesAgo: 240,
  },
  {
    id: "tech-cancellation",
    customer: "Tech Corp",
    description: "canceled their subscription",
    minutesAgo: 300,
  },
];
