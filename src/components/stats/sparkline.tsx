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
      className="col-start-2 row-start-2 aspect-auto h-6 w-full min-w-0 max-w-36 justify-self-end overflow-clip @min-[11rem]/metric:row-start-1 @min-[11rem]/metric:h-10 @min-[15rem]/metric:h-12"
    >
      <AreaChart
        accessibilityLayer={false}
        data={data}
        margin={{
          top: 3,
          right: 1,
          bottom: 2,
          left: 1,
        }}
      >
        <YAxis hide domain={["dataMin", "dataMax"]} />
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.26} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>

        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          fillOpacity={1}
          fill={`url(#${gradientId})`}
          dot={false}
          activeDot={false}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  );
}
