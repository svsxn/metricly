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
};

export type CustomerEvent = {
  id: string;
  customer: string;
  description: string;
  minutesAgo: number;
};
