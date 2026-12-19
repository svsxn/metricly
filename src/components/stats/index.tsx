import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { Card, CardContent } from "@/components/card";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Metric } from "@/types/analytics";
import { colors, metricDisplay } from "./display";
import Sparkline from "./sparkline";

function MetricCard({
  metric,
  className,
}: {
  metric: Metric;
  className: string;
}) {
  const { id, value, change, comparison, trend } = metric;
  const { Icon, label, color, format, lowerIsBetter } = metricDisplay[id];
  const styles = colors[color];
  const Arrow = change < 0 ? ArrowDownIcon : ArrowUpIcon;
  const improved = lowerIsBetter ? change < 0 : change > 0;

  return (
    <Card className={cn("gap-1.5", className)}>
      <div className="flex items-start gap-5">
        <div className={cn("p-2 rounded-md", styles.bg)}>
          <Icon color={styles.icon} size={28} />
        </div>
        <div>
          <p className="text-sm text-muted-foreground leading-tight">{label}</p>
          <p className="text-[28px] font-medium tabular-nums">
            {format(value)}
          </p>
        </div>
      </div>
      <CardContent className="flex items-end justify-between -mt-6">
        <div className="flex text-xs gap-2 flex-wrap">
          <div
            className={cn(
              "flex gap-1",
              improved ? "text-emerald-500" : "text-red-400",
              change === 0 && "text-muted-foreground",
            )}
          >
            {change !== 0 && <Arrow size={16} aria-hidden="true" />}
            <span>
              {change > 0 && "+"}
              {formatPercent(change)}
            </span>
          </div>
          <span className="text-muted-foreground">vs {comparison}</span>
        </div>
        <Sparkline data={trend} color={styles.icon} />
      </CardContent>
    </Card>
  );
}

type Props = {
  data: readonly Metric[];
  itemClassName?: string;
};

export default function Stats({
  data,
  itemClassName = "col-span-2 xl:col-span-1",
}: Props) {
  return data.map((metric) => (
    <MetricCard key={metric.id} metric={metric} className={itemClassName} />
  ));
}
