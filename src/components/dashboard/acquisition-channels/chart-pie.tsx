"use client";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Pie, PieChart } from "recharts";
import { formatNumber, formatShare } from "@/lib/format";
import type { Channel } from "@/types/analytics";

export type ChannelChartProps = {
  channels: (Channel & { fill: string })[];
  total: number;
  selected: Channel["id"] | null;
  onSelect: (id: Channel["id"]) => void;
};

export default function ChartPie({ channels, total, selected, onSelect }: ChannelChartProps) {
  const active = channels.find((channel) => channel.id === selected);
  return (
    <ChartContainer
      config={{}}
      className="channel-plot relative aspect-square w-full max-w-48 min-w-0 shrink-0 @min-[26rem]/channels:w-2/5 @min-[32rem]/channels:max-w-56"
    >
      <PieChart aria-label="Users by acquisition channel">
        <ChartTooltip
          cursor={false}
          isAnimationActive={false}
          active={active ? false : undefined}
          wrapperStyle={{ zIndex: 50 }}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          isAnimationActive={false}
          data={channels.map((channel) => ({
            ...channel,
            fillOpacity: !active || channel.id === selected ? 1 : 0.24,
          }))}
          onClick={(_, index) => onSelect(channels[index].id)}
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
        <div
          key={selected ?? "total"}
          className="flex flex-col items-center motion-safe:animate-in motion-safe:fade-in"
        >
          {active && <span className="text-xs font-medium">{active.name}</span>}
          <span className="text-2xl font-semibold tracking-tight tabular-nums @min-[32rem]/channels:text-[28px]">
            {formatNumber(active?.amount ?? total)}
          </span>
          <span className="text-xs text-muted-foreground">
            {active ? formatShare(active.amount, total) : "Active users"}
          </span>
        </div>
      </div>
    </ChartContainer>
  );
}
