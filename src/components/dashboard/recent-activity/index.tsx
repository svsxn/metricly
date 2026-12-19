import {
  Card,
  CardActionLabel,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/card";
import type { Activity } from "@/types/analytics";
import ActivityRow from "./activity";

export default function RecentActivity({
  activities,
}: {
  activities: readonly Activity[];
}) {
  return (
    <Card className="col-span-4 sm:col-span-2">
      <CardTitle>Recent Activity</CardTitle>
      <CardContent className="flex flex-col">
        {activities.map((activity) => (
          <ActivityRow key={activity.id} {...activity} />
        ))}
      </CardContent>
      <CardFooter>
        <CardActionLabel>View all activity</CardActionLabel>
      </CardFooter>
    </Card>
  );
}
