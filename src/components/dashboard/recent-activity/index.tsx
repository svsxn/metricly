import {
  Card,
  CardActionLabel,
  CardContent,
  CardFooter,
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
      <CardTitle>Recent Activity</CardTitle>
      <CardContent className="flex flex-1 flex-col justify-between gap-1">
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
      <CardFooter>
        <CardActionLabel>View all activity</CardActionLabel>
      </CardFooter>
    </Card>
  );
}
