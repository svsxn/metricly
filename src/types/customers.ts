import type { Channel, Activity } from "./analytics";

export type Customer = {
  id: string;
  name: string;
  email: string;
  plan: "Business" | "Pro" | "Basic";
  status: "Active" | "Trial" | "Canceled";
  mrr: number;
  joined: string;
  usage: number;
  lastActiveMinutesAgo: number;
  activeUsers: number;
  channel: Channel["id"];
};

export type CustomerEvent = {
  id: string;
  customer: string;
  customerId: string;
  type: Activity["type"];
  description: string;
  minutesAgo: number;
};
