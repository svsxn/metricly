import { formatNumber, formatShare } from "@/lib/format";
import type { ChannelChartProps } from "./chart-pie";

export default function Legend({ channels, total }: ChannelChartProps) {
  return (
    <div className="mx-auto w-full max-w-sm min-w-0 @min-[26rem]/channels:flex-1 space-y-2 text-sm">
      {channels.map((channel) => (
        <div
          key={channel.id}
          className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2"
        >
          <div className="flex min-w-0 items-center gap-2">
            <div
              className="size-2 shrink-0 rounded-xs"
              style={{ backgroundColor: channel.fill }}
            />
            <span className="wrap-anywhere">{channel.name}</span>
          </div>
          <span className="tabular-nums">{formatNumber(channel.amount)}</span>
          <span className="w-12 text-right tabular-nums text-muted-foreground">
            {formatShare(channel.amount, total)}
          </span>
        </div>
      ))}
    </div>
  );
}
