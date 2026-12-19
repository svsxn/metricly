"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  users: { label: "Users", color: "var(--chart-2)" },
};

export default function ChartArea({ data, series, interval }: Props) {
  const gradientId = useId();
  const {
    report: { metrics },
  } = useReport();
  const { color, label } = chartConfig[series];
  const format = series === "revenue" ? formatDollars : formatNumber;

  // A single closing balance has no line to plot. Compare both period ends
  // on the same zero-based scale instead.
  if (data.length === 1) {
    const value = data[0][series];
    const previous = metrics.baseline[series];
    const max = Math.max(value, previous, 1);
    return (
      <div className="flex h-48 flex-col justify-evenly sm:h-52">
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
    <div>
      <div className="flex items-center gap-1.5 text-muted-foreground text-[13px]">
        <div
          className="h-1 w-4 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
        />
        {label}{" "}
        <span className="ml-auto text-xs">
          As of {formatDate(data[data.length - 1].date)}
        </span>
      </div>
      <ChartContainer
        config={chartConfig}
        className="aspect-auto h-44 w-full min-w-0 overflow-clip sm:h-48"
      >
        <AreaChart
          accessibilityLayer
          aria-label={`${label}, ${interval}`}
          data={data}
          margin={{
            left: 2,
            right: 12,
            top: 18,
          }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            interval="preserveStartEnd"
            minTickGap={10}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value: string) =>
              interval === "Yearly"
                ? value.slice(0, 4)
                : interval === "Monthly"
                  ? formatDate(value).slice(0, 3)
                  : formatDate(value).split(",")[0]
            }
          />
          <YAxis
            domain={[
              (min: number) => Math.max(0, Math.floor(min * 0.94)),
              "auto",
            ]}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => formatAxisTick(value, series)}
            width={52}
          />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                labelFormatter={(value) => formatDate(String(value))}
                formatter={(value) => (
                  <>
                    <span className="text-muted-foreground">{label}</span>
                    <span className="ml-auto font-medium tabular-nums">
                      {format(Number(value))}
                    </span>
                  </>
                )}
              />
            }
          />
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.8} />
            <stop offset="95%" stopColor={color} stopOpacity={0.1} />
          </linearGradient>
          <Area
            dot={false}
            dataKey={series}
            isAnimationActive={false}
            type="linear"
            fill={`url(#${gradientId})`}
            fillOpacity={0.4}
            stroke={color}
            strokeWidth={1.25}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
