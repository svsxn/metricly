import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/card";
import type { MonthlyMetrics, Series } from "@/types/analytics";
import PeriodSelect from "./period-select";
import ChartArea from "./chart-area";

type Props = {
  series: Series;
  data: MonthlyMetrics[];
};

export default function OverTime({ series, data }: Props) {
  const title =
    series === "revenue" ? "Revenue Over Time" : "Active Users Over Time";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm min-[400px]:text-base">{title}</CardTitle>
        <CardAction>
          <PeriodSelect label={title} />
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartArea data={data} series={series} />
      </CardContent>
    </Card>
  );
}
