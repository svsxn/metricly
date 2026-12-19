import type { Series } from "@/types/analytics";

const number = new Intl.NumberFormat("en-US");
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 2,
});
const share = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const date = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export const formatNumber = number.format;
export const formatDollars = dollars.format;
export const formatMoney = money.format;

// Ratios are fractions, so 0.25 displays as 25%.
export const formatPercent = percent.format;

export function formatAxisTick(value: number, series: Series) {
  const amount =
    Math.abs(value) >= 1000
      ? `${formatNumber(value / 1000)}k`
      : formatNumber(value);
  return series === "revenue" ? `$${amount}` : amount;
}

export function formatShare(amount: number, total: number) {
  return share.format(total === 0 ? 0 : amount / total);
}

export function formatDate(isoDate: string) {
  return date.format(new Date(isoDate));
}

export function formatTimeAgo(minutes: number) {
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${Math.floor(minutes)}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  const days = Math.floor(minutes / 1440);
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.min(11, Math.floor(days / 30))}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}
