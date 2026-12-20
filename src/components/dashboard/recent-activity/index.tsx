import ActivityHistory from "../activity-history";
import {
  Card,
  CardActionLabel,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/card";
import type { CustomerEvent } from "@/types/customers";
import ActivityRow from "./activity";

export default function RecentActivity({
  activities,
}: {
  activities: readonly CustomerEvent[];
}) {
  return (
    <Card className="@max-[56rem]/dashboard:col-span-full">
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
        <ActivityHistory>
          <button type="button" className="min-h-8 rounded-sm">
            <CardActionLabel>
              View all<span className="sr-only"> activity</span>
            </CardActionLabel>
          </button>
        </ActivityHistory>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-start divide-y">
        {!activities.length && (
          <p className="text-sm text-muted-foreground">
            No activity in this range.
          </p>
        )}
        {activities.slice(0, 5).map((activity) => (
          <ActivityRow
            key={activity.id}
            {...activity}
            description={`${activity.customer} ${activity.description}`}
          />
        ))}
      </CardContent>
    </Card>
  );
}
