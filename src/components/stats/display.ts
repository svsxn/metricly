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
  violet: { bg: "bg-chart-1/12 text-chart-1", tint: "from-chart-1/10", line: "var(--chart-1)" },
  blue: { bg: "bg-chart-2/12 text-chart-2", tint: "from-chart-2/10", line: "var(--chart-2)" },
  teal: { bg: "bg-chart-3/12 text-chart-3", tint: "from-chart-3/10", line: "var(--chart-3)" },
  red: { bg: "bg-chart-5/12 text-chart-5", tint: "from-chart-5/10", line: "var(--chart-5)" },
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
    label: "MRR",
    color: "violet",
    format: formatDollars,
  },
  users: {
    Icon: UsersIcon,
    label: "Active users",
    color: "blue",
    format: formatNumber,
  },
  conversion: {
    Icon: TrendingUpIcon,
    label: "Conversion rate",
    color: "teal",
    format: formatPercent,
  },
  churn: {
    Icon: TrendingDownIcon,
    label: "Churn rate",
    color: "red",
    format: formatPercent,
    lowerIsBetter: true,
  },
  customers: {
    Icon: UsersIcon,
    label: "Total customers",
    color: "violet",
    format: formatNumber,
  },
  subscriptions: {
    Icon: ShieldCheckIcon,
    label: "Active subscriptions",
    color: "blue",
    format: formatNumber,
  },
  trials: {
    Icon: Clock4Icon,
    label: "Trial customers",
    color: "teal",
    format: formatNumber,
  },
  atRisk: {
    Icon: TriangleAlertIcon,
    label: "At risk",
    color: "red",
    format: formatNumber,
    lowerIsBetter: true,
  },
};
