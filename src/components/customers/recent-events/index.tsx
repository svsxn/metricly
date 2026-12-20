import ActivityHistory from "@/components/dashboard/activity-history";
import ActivityRow from "@/components/dashboard/recent-activity/activity";
import {
  Card,
  CardActionLabel,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/card";
import type { CustomerEvent } from "@/types/customers";

export default function RecentEvents({
  events,
}: {
  events: readonly CustomerEvent[];
}) {
  return (
    <Card className="col-span-full @min-[66rem]/dashboard:col-span-1">
      <CardHeader>
        <CardTitle>Recent events</CardTitle>
        <ActivityHistory>
          <button type="button" className="min-h-8 rounded-sm">
            <CardActionLabel>
              View all<span className="sr-only"> events</span>
            </CardActionLabel>
          </button>
        </ActivityHistory>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-3">
        {!events.length && (
          <p className="text-sm text-muted-foreground">
            No events in this range.
          </p>
        )}
        {events.slice(0, 5).map((event) => (
          <ActivityRow compact key={event.id} event={event} />
        ))}
      </CardContent>
    </Card>
  );
}
