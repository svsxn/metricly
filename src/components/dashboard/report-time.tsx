import { REPORT_END } from "@/data/catalog";
import { activityTimestamp } from "@/data/periods";
import { formatDate, formatTimeAgo } from "@/lib/format";
import { useReport } from "./report-provider";

export default function ReportTime({
  minutesAgo,
  showTime = false,
}: {
  minutesAgo: number;
  showTime?: boolean;
}) {
  const { report } = useReport();
  const close = report.range.to;
  const timestamp = activityTimestamp(close, minutesAgo);
  const date = formatDate(timestamp);
  const time = `${timestamp.slice(11, 16)} UTC`;
  const historical = close !== REPORT_END;

  return (
    <time dateTime={timestamp} title={`${date} · ${time}`}>
      {historical ? date : formatTimeAgo(minutesAgo)}
      {historical && showTime && <span className="block">{time}</span>}
    </time>
  );
}
