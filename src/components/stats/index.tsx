import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react";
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
  const Arrow = (change ?? 0) < 0 ? ArrowDownRightIcon : ArrowUpRightIcon;
  const improved = change !== null && (lowerIsBetter ? change < 0 : change > 0);

  return (
    <Card
      className={cn(
        "@container/metric gap-0 bg-radial-[at_100%_0%] to-transparent to-65% p-3 sm:p-4 2xl:p-5",
        styles.tint,
      )}
    >
      <h2 className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground @min-[11rem]/metric:gap-2.5 @min-[11rem]/metric:text-[13px] @min-[13rem]/metric:text-sm">
        <span
          className={cn(
            "hidden shrink-0 items-center justify-center rounded-lg @min-[7.625rem]/metric:flex @max-[11rem]/metric:bg-transparent @min-[11rem]/metric:size-8 @min-[11rem]/metric:ring-1 @min-[11rem]/metric:ring-current/15 @min-[11rem]/metric:ring-inset",
            styles.bg,
          )}
        >
          <Icon
            className="size-4 @min-[11rem]/metric:size-[18px]"
            aria-hidden="true"
          />
        </span>
        {id === "revenue" ? (
          <abbr title="Monthly recurring revenue" className="no-underline">
            {label}
          </abbr>
        ) : id === "subscriptions" ? (
          <>
            <span className="@min-[12rem]/metric:hidden">Subscribers</span>
            <span className="hidden @min-[12rem]/metric:inline">{label}</span>
          </>
        ) : (
          label
        )}
      </h2>
      <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-1.5 @min-[11rem]/metric:mt-3 @min-[11rem]/metric:gap-x-3">
        <p className="col-span-full text-[24px] leading-[1.12] font-semibold tracking-[-0.045em] tabular-nums @min-[11rem]/metric:col-span-1 @min-[11rem]/metric:text-[28px] @min-[15rem]/metric:text-[32px]">
          {format(value)}
        </p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] @min-[11rem]/metric:col-span-full @min-[11rem]/metric:text-xs">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-md px-1 py-0.5 font-medium tabular-nums @min-[11rem]/metric:px-1.5",
              !change
                ? "bg-muted text-muted-foreground"
                : improved
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "bg-rose-500/10 text-rose-700 dark:text-rose-300",
            )}
          >
            {!!change && (
              <Arrow
                className="hidden size-3.5 @min-[11rem]/metric:block"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            )}
            {change !== null && change > 0 && "+"}
            {change === null ? "N/A" : formatPercent(change)}
          </span>
          <span className="text-muted-foreground @max-[11rem]/metric:sr-only">
            vs {comparison}
          </span>
        </div>
        {trend.length > 1 && (
          <Sparkline
            data={trend}
            color={styles.line}
            description={`${label} from ${format(trend[0].value)} in the comparison period to ${format(value)} in the selected period`}
          />
        )}
      </div>
    </Card>
  );
}

export default function Stats({ data }: { data: readonly Metric[] }) {
  return (
    <div className="col-span-full grid gap-2.5 min-[320px]:grid-cols-2 sm:gap-4 @min-[56rem]/dashboard:grid-cols-4 2xl:gap-5">
      {data.map((metric) => (
        <MetricCard key={metric.id} metric={metric} />
      ))}
      {data.length > 0 && (
        <p
          aria-hidden="true"
          className="col-span-full text-center text-xs text-muted-foreground @min-[26rem]/dashboard:hidden"
        >
          Compared with {data[0].comparison}
        </p>
      )}
    </div>
  );
}
