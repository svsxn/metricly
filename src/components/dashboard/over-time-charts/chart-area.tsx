"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useId } from "react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { MonthlyMetrics, Series } from "@/types/analytics";
import { formatAxisTick, formatDollars, formatNumber } from "@/lib/format";

type Props = {
  series: Series;
  data: MonthlyMetrics[];
};

const chartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  users: { label: "Users", color: "var(--chart-2)" },
};

export default function ChartArea({ data, series }: Props) {
  const gradientId = useId();
  const { color, label } = chartConfig[series];
  const format = series === "revenue" ? formatDollars : formatNumber;

  return (
    <div>
      <div className="flex items-center gap-1.5 text-muted-foreground text-[13px]">
        <div
          className="h-1 w-4 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
        />
        {label}
      </div>
      <ChartContainer
        config={chartConfig}
        className="aspect-auto h-44 w-full min-w-0 overflow-clip sm:h-48"
      >
        <AreaChart
          accessibilityLayer
          aria-label={`${label} by month`}
          data={data}
          margin={{
            left: 2,
            right: 12,
            top: 18,
          }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            interval="preserveStartEnd"
            minTickGap={10}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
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
