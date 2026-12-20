import { formatNumber, formatShare } from "@/lib/format";
import type { ChannelChartProps } from "./chart-pie";

export default function Legend({ channels, total, selected, onSelect }: ChannelChartProps) {
  return (
    <div className="mx-auto w-full max-w-sm min-w-0 @min-[26rem]/channels:flex-1 divide-y text-[13px] @min-[32rem]/channels:text-sm">
      {channels.map((channel) => (
        <button
          type="button"
          key={channel.id}
          aria-pressed={channel.id === selected}
          aria-label={`${channel.name}, ${formatNumber(channel.amount)} users, ${formatShare(channel.amount, total)}`}
          onClick={() => onSelect(channel.id)}
          className="group grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 px-1.5 py-2 text-left transition-colors hover:bg-muted/60 aria-pressed:rounded-md aria-pressed:bg-muted"
        >
          <span className="flex min-w-0 items-center gap-2">
            <span
              className="size-2.5 shrink-0 rounded-full group-aria-pressed:ring-2 group-aria-pressed:ring-current/20 group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-muted"
              style={{ backgroundColor: channel.fill }}
            />
            <span className="wrap-anywhere">{channel.name}</span>
          </span>
          <span className="font-medium tabular-nums">
            {formatNumber(channel.amount)}
          </span>
          <span className="w-14 text-right tabular-nums text-muted-foreground">
            {formatShare(channel.amount, total)}
          </span>
        </button>
      ))}
    </div>
  );
}
