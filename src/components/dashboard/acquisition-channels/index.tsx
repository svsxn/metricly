import {
  Card,
  CardActionLabel,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/card";
import type { Channel } from "@/types/analytics";
import ChartPie from "./chart-pie";
import Legend from "./legend";

const colors: Record<Channel["id"], string> = {
  direct: "var(--accent-violet)",
  search: "var(--accent-blue)",
  referral: "var(--accent-teal)",
  social: "var(--accent-amber)",
  email: "var(--accent-rose)",
};

export default function AcquisitionChannels({
  channels,
  total,
}: {
  channels: readonly Channel[];
  total: number;
}) {
  const data = channels.map((channel) => ({
    ...channel,
    fill: colors[channel.id],
  }));

  return (
    <Card className="col-span-4 sm:col-span-2">
      <CardTitle>Top Acquisition Channels</CardTitle>
      <CardContent className="flex flex-col gap-5 xl:flex-row xl:items-center">
        <ChartPie channels={data} total={total} />
        <Legend channels={data} total={total} />
      </CardContent>
      <CardFooter>
        <CardActionLabel>View full report</CardActionLabel>
      </CardFooter>
    </Card>
  );
}
