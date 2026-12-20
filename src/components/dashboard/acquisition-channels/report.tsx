import type { ReactNode } from "react";
import {
  formatDate,
  formatNumber,
  formatDollars,
  formatShare,
} from "@/lib/format";
import { useReport } from "../report-provider";
import ReportDialog from "../report-dialog";
import type { Channel } from "@/types/analytics";

const colors: Record<Channel["id"], string> = {
  direct: "var(--accent-violet)",
  search: "var(--accent-blue)",
  referral: "var(--accent-teal)",
  social: "var(--accent-amber)",
  email: "var(--accent-rose)",
};

export function useChannels() {
  const {
    report: { channels, metrics, range },
  } = useReport();
  return {
    data: channels.map((channel) => ({ ...channel, fill: colors[channel.id] })),
    total: metrics.current.users,
    range,
  };
}

export default function ChannelReport({ children }: { children: ReactNode }) {
  const { data, total, range } = useChannels();
  return (
    <ReportDialog
      title="Acquisition channels"
      description={`${formatNumber(total)} active users as of ${formatDate(range.to)}`}
      trigger={children}
    >
      <div className="divide-y">
        {data.map((channel) => (
          <section key={channel.id} className="py-4 first:pt-0 last:pb-0">
            <div className="flex items-center justify-between gap-2 text-sm">
              <h3 className="font-medium">{channel.name}</h3>
              <span className="text-xs tabular-nums">
                {formatNumber(channel.amount)} users ·{" "}
                {formatShare(channel.amount, total)}
              </span>
            </div>
            <div className="my-3 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full"
                style={{
                  backgroundColor: channel.fill,
                  width: `${(channel.amount / total) * 100}%`,
                }}
              />
            </div>
            <dl className="grid grid-cols-3 text-xs">
              {[
                ["Customers", formatNumber(channel.accounts)],
                ["Subscribers", formatNumber(channel.subscriptions)],
                ["MRR", formatDollars(channel.revenue)],
              ].map(([label, value]) => (
                <div key={label} className="last:text-right">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-sm tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </ReportDialog>
  );
}
