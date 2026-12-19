"use client";

import { useId } from "react";
import { Area, AreaChart, YAxis } from "recharts";
import type { Metric } from "@/types/analytics";
import { type ChartConfig, ChartContainer } from "../ui/chart";

type Props = {
  data: Metric["trend"];
  color?: string;
};

const chartConfig = {
  value: {
    label: "Value",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

export default function Sparkline({ data, color = "var(--primary)" }: Props) {
  const gradientId = useId();

  return (
    <ChartContainer
      config={chartConfig}
      aria-hidden="true"
      className="col-start-2 row-start-1 h-6 w-full min-w-0 max-w-32 overflow-clip justify-self-end aspect-auto @min-[12rem]/metric:row-end-3 @min-[12rem]/metric:h-9 @min-[19rem]/metric:col-start-3 @min-[19rem]/metric:row-end-2"
    >
      <AreaChart
        accessibilityLayer={false}
        data={data}
        margin={{
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
        }}
      >
        <YAxis hide domain={["dataMin", "dataMax"]} />
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>

        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          dot={false}
          activeDot={false}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  );
}
