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
    series === "revenue" ? "Revenue Over Time" : "Active Users Over Time";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm min-[400px]:text-base">{title}</CardTitle>
        <CardAction>
          <PeriodSelect label={title} value={interval} onChange={setInterval} />
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartArea
          data={groupPoints(data, interval)}
          interval={interval}
          series={series}
        />
      </CardContent>
    </Card>
  );
}
