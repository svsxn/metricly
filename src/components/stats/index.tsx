import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { Card } from "@/components/card";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Metric } from "@/types/analytics";
import { colors, metricDisplay } from "./display";
import Sparkline from "./sparkline";

function MetricCard({ metric }: { metric: Metric }) {
  const { id, value, change, comparison, trend } = metric;
  const { Icon, label, color, format, lowerIsBetter } = metricDisplay[id];
  const styles = colors[color];
  const Arrow = (change ?? 0) < 0 ? ArrowDownIcon : ArrowUpIcon;
  const improved = change !== null && (lowerIsBetter ? change < 0 : change > 0);

  return (
    <Card className="@container/metric gap-1.5 p-3 sm:p-4 2xl:px-5">
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1 @min-[12rem]/metric:gap-x-3">
        <div
          className={cn(
            "rounded-md p-1.5 @min-[12rem]/metric:row-span-2 @min-[12rem]/metric:p-2",
            styles.bg,
          )}
        >
          <Icon
            color={styles.icon}
            className="size-4 @min-[12rem]/metric:size-6"
            aria-hidden="true"
          />
        </div>
        <h2 className="flex min-h-8 items-center text-xs text-muted-foreground @min-[12rem]/metric:min-h-0 @min-[12rem]/metric:text-sm">
          {label}
        </h2>
        <p className="col-span-full text-2xl font-medium leading-tight tabular-nums @min-[12rem]/metric:col-span-1 @min-[12rem]/metric:text-[28px]">
          {format(value)}
        </p>
      </div>
      <div className="mt-auto grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1 text-xs @min-[19rem]/metric:grid-cols-[auto_auto_1fr]">
        <span
          className={cn(
            "flex items-center gap-1",
            improved ? "text-emerald-500" : "text-red-400",
            !change && "text-muted-foreground",
          )}
        >
          {!!change && <Arrow size={14} aria-hidden="true" />}
          <span>
            {change !== null && change > 0 && "+"}
            {change === null ? "N/A" : formatPercent(change)}
          </span>
        </span>
        <span className="col-span-full text-muted-foreground @min-[12rem]/metric:col-span-1">
          vs {comparison}
        </span>
        {trend.length > 1 && <Sparkline data={trend} color={styles.icon} />}
      </div>
    </Card>
  );
}

export default function Stats({ data }: { data: readonly Metric[] }) {
  return (
    <div className="col-span-full grid gap-3 sm:gap-4 @min-[19rem]/dashboard:grid-cols-2 @min-[57rem]/dashboard:grid-cols-4">
      {data.map((metric) => (
        <MetricCard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}
