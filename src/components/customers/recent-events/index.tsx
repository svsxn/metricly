import ActivityHistory from "@/components/dashboard/activity-history";
import {
  ArrowUpCircleIcon,
  CreditCardIcon,
  UserPlusIcon,
  ClockIcon,
  DollarSignIcon,
  XCircleIcon,
} from "lucide-react";
import {
  Card,
  CardActionLabel,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/card";
import { formatTimeAgo } from "@/lib/format";
import type { CustomerEvent } from "@/types/customers";

const icons = {
  cancellation: XCircleIcon,
  user: UserPlusIcon,
  subscription: CreditCardIcon,
  trial: ClockIcon,
  payment: DollarSignIcon,
  plan: ArrowUpCircleIcon,
};

export default function RecentEvents({
  events,
}: {
  events: readonly CustomerEvent[];
}) {
  return (
    <Card className="col-span-full @min-[66rem]/dashboard:col-span-1">
      <CardTitle>Recent Customer Events</CardTitle>
      <CardContent className="flex flex-1 flex-col justify-between gap-1">
        {!events.length && (
          <p className="text-sm text-muted-foreground">
            No events in this range.
          </p>
        )}
        {events
          .slice(0, 5)
          .map(({ id, customer, description, minutesAgo, type }) => {
            const Icon = icons[type];
            return (
              <div
                key={id}
                className="flex items-center justify-between gap-2 p-1 rounded-sm hover:bg-muted/50"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <div className="flex items-center justify-center shrink-0 size-6 bg-primary/20 text-accent-violet rounded-sm">
                    <Icon size={14} aria-hidden="true" />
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
            );
          })}
      </CardContent>
      <CardFooter>
        <ActivityHistory>
          <button type="button" className="min-h-8 rounded-sm">
            <CardActionLabel revealArrow>View all events</CardActionLabel>
          </button>
        </ActivityHistory>
      </CardFooter>
    </Card>
  );
}
