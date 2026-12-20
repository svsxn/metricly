import { useState } from "react";
import type { Channel } from "@/types/analytics";
import {
  Card,
  CardActionLabel,
  CardHeader,
  CardContent,
  CardTitle,
} from "@/components/card";
import ChartPie from "./chart-pie";
import Legend from "./legend";
import ChannelReport, { useChannels } from "./report";

export default function AcquisitionChannels() {
  const { data, total } = useChannels();
  const [selected, setSelected] = useState<Channel["id"] | null>(null);
  const chart = {
    channels: data,
    total,
    selected,
    onSelect: (id: Channel["id"]) => setSelected(selected === id ? null : id),
  };
  return (
    <Card className="@container/channels @max-[59rem]/dashboard:col-span-full">
      <CardHeader>
        <CardTitle>Acquisition channels</CardTitle>
        <ChannelReport>
          <button type="button" className="min-h-8 rounded-sm">
            <CardActionLabel>View report</CardActionLabel>
          </button>
        </ChannelReport>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center justify-center gap-5 @min-[26rem]/channels:flex-row @min-[32rem]/channels:gap-8">
        <ChartPie {...chart} />
        <Legend {...chart} />
      </CardContent>
    </Card>
  );
}
