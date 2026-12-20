"use client";
import { useState } from "react";
import { defaultInterval, groupPoints, type Period } from "@/data/periods";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/card";
import type { DataPoint, Series } from "@/types/analytics";
import PeriodSelect from "./period-select";
import ChartArea from "./chart-area";

type Props = {
  series: Series;
  range: Period;
  data: DataPoint[];
};

export default function OverTime({ series, data, range }: Props) {
  const [interval, setInterval] = useState(() => defaultInterval(range));
  const title =
    series === "revenue" ? "MRR over time" : "Active users over time";

  return (
    <Card className="@container/chart gap-3">
      <CardHeader>
        <CardTitle className="text-sm @min-[17rem]/chart:text-base">
          {title}
        </CardTitle>
        <CardAction>
          <PeriodSelect label={title} value={interval} onChange={setInterval} />
        </CardAction>
      </CardHeader>
      <CardContent key={interval} className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200">
        <ChartArea
          data={groupPoints(data, interval)}
          interval={interval}
          series={series}
        />
      </CardContent>
    </Card>
  );
}
