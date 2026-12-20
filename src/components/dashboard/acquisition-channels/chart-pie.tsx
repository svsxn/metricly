"use client";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Pie, PieChart } from "recharts";
import { formatNumber } from "@/lib/format";
import type { Channel } from "@/types/analytics";

export type ChannelChartProps = {
  channels: (Channel & { fill: string })[];
  total: number;
};

export default function ChartPie({ channels, total }: ChannelChartProps) {
  return (
    <ChartContainer
      config={{}}
      className="channel-plot relative aspect-square w-full max-w-48 min-w-0 shrink-0 @min-[26rem]/channels:w-2/5 @min-[32rem]/channels:max-w-56"
    >
      <PieChart aria-label="Users by acquisition channel">
        <ChartTooltip
          cursor={false}
          wrapperStyle={{ zIndex: 50 }}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          isAnimationActive={false}
          data={channels}
          dataKey="amount"
          nameKey="name"
          innerRadius="74%"
          startAngle={90}
          endAngle={-270}
          outerRadius="95%"
          cornerRadius={4}
          paddingAngle={3}
          stroke="none"
        />
      </PieChart>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-semibold tracking-tight tabular-nums @min-[32rem]/channels:text-[28px]">
            {formatNumber(total)}
          </span>
          <span className="text-xs text-muted-foreground">Active users</span>
        </div>
      </div>
    </ChartContainer>
  );
}
