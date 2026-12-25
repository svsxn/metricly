"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  XAxis,
  YAxis,
  usePlotArea,
} from "recharts";
import { useId } from "react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { DataPoint, Series } from "@/types/analytics";
import {
  formatAxisTick,
  formatDate,
  formatDollars,
  formatNumber,
} from "@/lib/format";

import type { Interval } from "@/data/periods";
import { useReport } from "../report-provider";

type Props = {
  interval: Interval;
  series: Series;
  data: DataPoint[];
};

const chartConfig = {
  revenue: { label: "MRR", color: "var(--chart-1)" },
  users: { label: "Users", color: "var(--chart-2)" },
};

function DateAxis({ data, interval }: Pick<Props, "data" | "interval">) {
  // Keep the first and last dates while spacing the labels across the plot.
  const width = usePlotArea()?.width ?? 0;
  const steps = Math.min(data.length - 1, Math.max(1, Math.floor(width / 70)));
  const ticks = Array.from(
    { length: steps + 1 },
    (_, i) => data[Math.round((i * (data.length - 1)) / steps)].date,
  );
  return (
    <XAxis
      dataKey="date"
      interval="preserveStartEnd"
      minTickGap={8}
      ticks={ticks}
      tick={{ fill: "var(--muted-foreground)" }}
      tickLine={false}
      axisLine={false}
      tickMargin={12}
      tickFormatter={(value: string) =>
        interval === "Yearly"
          ? value.slice(0, 4)
          : interval === "Monthly"
            ? formatDate(value).slice(0, 3)
            : formatDate(value).split(",")[0]
      }
    />
  );
}

export default function ChartArea({ data, series, interval }: Props) {
  const gradientId = useId();
  const {
    report: { metrics },
  } = useReport();
  const { color, label } = chartConfig[series];
  const revenue = series === "revenue";
  const format = revenue ? formatDollars : formatNumber;

  const last = data[data.length - 1];

  // A single closing balance has no line to plot. Compare both period ends
  // on the same zero-based scale instead.
  if (data.length === 1) {
    const value = data[0][series];
    const previous = metrics.baseline[series];
    const max = Math.max(value, previous, 1);
    return (
      <div className="flex h-48 flex-col justify-evenly sm:h-56">
        <p className="text-[13px] text-muted-foreground">{label} at close</p>
        <dl className="space-y-5">
          {[
            { date: data[0].date, amount: value },
            { date: metrics.previous.to, amount: previous },
          ].map(({ date, amount }, index) => (
            <div key={date}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <dt className="text-muted-foreground">{formatDate(date)}</dt>
                <dd className="font-medium tabular-nums">{format(amount)}</dd>
              </div>
              <div
                aria-hidden="true"
                className="mt-2 h-2.5 overflow-hidden rounded-sm bg-muted"
              >
                <div
                  className="h-full rounded-sm"
                  style={{
                    width: `${(amount / max) * 100}%`,
                    backgroundColor: color,
                    opacity: index === 0 ? 1 : 0.45,
                  }}
                />
              </div>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <ChartContainer
      config={chartConfig}
      className="trend-plot relative aspect-auto h-48 w-full min-w-0 overflow-clip sm:h-56 2xl:h-60"
    >
      <AreaChart
        accessibilityLayer
        aria-label={`${label}, ${interval}`}
        data={data}
        margin={{
          left: 6,
          right: 14,
          top: 12,
        }}
      >
        <CartesianGrid
          vertical={false}
          stroke="var(--border)"
          strokeDasharray="4 4"
        />
        <DateAxis data={data} interval={interval} />
        <YAxis
          tick={{ fill: "var(--muted-foreground)" }}
          domain={[
            (min: number) => Math.max(0, Math.floor(min * 0.99)),
            "auto",
          ]}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => formatAxisTick(value, series)}
          width="auto"
        />
        <ChartTooltip
          isAnimationActive={false}
          cursor={{ stroke: color, strokeDasharray: "4 4", strokeOpacity: 0.7 }}
          content={
            <ChartTooltipContent
              className="gap-2 border-border bg-popover p-3 shadow-lg"
              labelClassName="text-muted-foreground"
              labelFormatter={(value) => formatDate(String(value))}
              formatter={(value) => (
                <>
                  <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
                  <span>{label}</span>
                  <span className="ml-auto pl-2 font-semibold tabular-nums">
                    {format(Number(value))}
                  </span>
                </>
              )}
            />
          }
        />
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="5%"
            stopColor={color}
            stopOpacity={revenue ? 0.31 : 0.09}
          />
          <stop offset="100%" stopColor={color} stopOpacity={0.01} />
        </linearGradient>
        <Area
          dot={
            !revenue && data.length <= 31
              ? {
                  r: 2.25,
                  strokeWidth: 1.5,
                  stroke: color,
                  fill: "var(--card)",
                }
              : false
          }
          dataKey={series}
          isAnimationActive={false}
          type={revenue ? "monotone" : "stepAfter"}
          activeDot={{ r: 5, stroke: "var(--card)", strokeWidth: 2 }}
          fill={`url(#${gradientId})`}
          fillOpacity={1}
          stroke={color}
          strokeLinecap="round"
          strokeWidth={revenue ? 2.5 : 2}
          strokeLinejoin="round"
        />
        <ReferenceDot
          x={last.date}
          y={last[series]}
          r={8}
          fill={color}
          stroke="none"
          fillOpacity={0.18}
        />
        <ReferenceDot
          x={last.date}
          y={last[series]}
          r={4.5}
          fill={color}
          stroke="var(--card)"
          strokeWidth={1.5}
        />
      </AreaChart>
    </ChartContainer>
  );
}
