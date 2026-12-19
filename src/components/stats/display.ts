import {
  CircleDollarSignIcon,
  Clock4Icon,
  type LucideIcon,
  ShieldCheckIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  TriangleAlertIcon,
  UsersIcon,
} from "lucide-react";
import { formatDollars, formatNumber, formatPercent } from "@/lib/format";
import type { MetricId } from "@/types/analytics";

export const colors = {
  violet: { bg: "bg-chart-1/20", icon: "var(--chart-1)" },
  blue: { bg: "bg-chart-2/20", icon: "var(--chart-2)" },
  teal: { bg: "bg-chart-3/20", icon: "var(--chart-3)" },
  red: { bg: "bg-chart-5/20", icon: "var(--chart-5)" },
};

type MetricDisplay = {
  Icon: LucideIcon;
  label: string;
  color: keyof typeof colors;
  format: (value: number) => string;
  lowerIsBetter?: boolean;
};

export const metricDisplay: Record<MetricId, MetricDisplay> = {
  revenue: {
    Icon: CircleDollarSignIcon,
    label: "Monthly Revenue",
    color: "violet",
    format: formatDollars,
  },
  users: {
    Icon: UsersIcon,
    label: "Active Users",
    color: "blue",
    format: formatNumber,
  },
  conversion: {
    Icon: TrendingUpIcon,
    label: "Conversion Rate",
    color: "teal",
    format: formatPercent,
  },
  churn: {
    Icon: TrendingDownIcon,
    label: "Churn Rate",
    color: "red",
    format: formatPercent,
    lowerIsBetter: true,
  },
  customers: {
    Icon: UsersIcon,
    label: "Total Customers",
    color: "violet",
    format: formatNumber,
  },
  subscriptions: {
    Icon: ShieldCheckIcon,
    label: "Active Subscriptions",
    color: "blue",
    format: formatNumber,
  },
  trials: {
    Icon: Clock4Icon,
    label: "Trial Customers",
    color: "teal",
    format: formatNumber,
  },
  atRisk: {
    Icon: TriangleAlertIcon,
    label: "At Risk",
    color: "red",
    format: formatNumber,
    lowerIsBetter: true,
  },
};
