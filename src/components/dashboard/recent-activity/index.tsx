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
    <Card className="@max-[56rem]/dashboard:col-span-full">
      <CardTitle>Recent Activity</CardTitle>
      <CardContent className="flex flex-1 flex-col justify-between gap-1">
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
