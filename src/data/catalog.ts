import type { Customer } from "@/types/customers";
import type { Channel } from "@/types/analytics";

// One fixed close of business. Dates are UTC calendar days, not local instants.
export const REPORT_START = "2025-12-01";
export const REPORT_END = "2026-11-30";
export const PAGE_SIZE = 6;
export const PRICES = { Basic: 9, Pro: 29, Business: 499 };
export const CHANNEL_NAMES: Record<Channel["id"], string> = {
  direct: "Direct",
  search: "Google Search",
  referral: "Referral",
  social: "Social Media",
  email: "Email",
};

export const isAtRisk = (customer: Customer) =>
  customer.status === "Active" && customer.lastActiveMinutesAgo >= 14 * 1440;
