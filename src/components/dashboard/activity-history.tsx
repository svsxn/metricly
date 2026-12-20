import { useState, type ReactNode } from "react";
import { formatDate, formatNumber } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ReportDialog from "./report-dialog";
import { useReport } from "./report-provider";
import ActivityRow from "./recent-activity/activity";

function History() {
  const {
    report: { events },
  } = useReport();
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(15);
  const search = query.trim().toLowerCase();
  const matches = events.filter((event) =>
    (event.customer + " " + event.description).toLowerCase().includes(search),
  );
  return (
    <div className="space-y-3">
      <Input
        aria-label="Search activity"
        placeholder="Search customers or events…"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setLimit(15);
        }}
      />
      <p role="status" className="text-xs text-muted-foreground">
        {matches.length
          ? `${formatNumber(matches.length)} matching ${matches.length === 1 ? "event" : "events"}`
          : "No matching events"}
      </p>
      <div className="space-y-2">
        {matches.slice(0, limit).map((event) => (
          <ActivityRow
            key={event.id}
            {...event}
            description={`${event.customer} ${event.description}`}
          />
        ))}
      </div>
      {matches.length > limit && (
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setLimit((n) => n + 15)}
        >
          Show more events
        </Button>
      )}
    </div>
  );
}

export default function ActivityHistory({ children }: { children: ReactNode }) {
  const {
    report: { range },
  } = useReport();
  return (
    <ReportDialog
      title="Activity history"
      description={`${formatDate(range.from)} – ${formatDate(range.to)} · Times relative to report close`}
      trigger={children}
    >
      <History />
    </ReportDialog>
  );
}
