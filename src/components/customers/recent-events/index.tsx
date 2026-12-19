import { CircleChevronUpIcon } from "lucide-react";
import {
  Card,
  CardActionLabel,
  CardContent,
  CardFooter,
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
      <CardTitle>Recent Customer Events</CardTitle>
      <CardContent className="flex flex-col gap-1">
        {events.map(({ id, customer, description, minutesAgo }) => (
          <div
            key={id}
            className="flex items-center justify-between gap-2 p-1 rounded-sm hover:bg-muted/50"
          >
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex items-center justify-center shrink-0 size-5.5 bg-primary rounded-sm">
                <CircleChevronUpIcon size={18} />
              </div>
              <p className="wrap-anywhere text-[13px]">
                {customer}{" "}
                <span className="text-xs text-muted-foreground">
                  {description}
                </span>
              </p>
            </div>
            <p className="shrink-0 text-xs text-muted-foreground">
              {formatTimeAgo(minutesAgo)}
            </p>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <CardActionLabel revealArrow>View all events</CardActionLabel>
      </CardFooter>
    </Card>
  );
}
