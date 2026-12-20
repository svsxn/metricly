import ActivityHistory from "@/components/dashboard/activity-history";
import { activityMap } from "@/components/dashboard/recent-activity/activity";
import {
  Card,
  CardActionLabel,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/card";
import { formatTimeAgo } from "@/lib/format";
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
        {events
          .slice(0, 5)
          .map(({ id, customer, description, minutesAgo, type }) => {
            const { Icon, classes } = activityMap[type];
            return (
              <div key={id} className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <div
                    className={`grid size-7 shrink-0 place-items-center rounded-full ${classes}`}
                  >
                    <Icon size={14} aria-hidden="true" />
                  </div>
                  <p className="wrap-anywhere text-[13px] font-medium">
                    {customer}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      {description}
                    </span>
                  </p>
                </div>
                <p className="shrink-0 text-xs text-muted-foreground">
                  {formatTimeAgo(minutesAgo)}
                </p>
              </div>
            );
          })}
      </CardContent>
    </Card>
  );
}
