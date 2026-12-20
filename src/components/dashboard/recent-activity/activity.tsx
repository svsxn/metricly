import type { CustomerEvent } from "@/types/customers";
import { cn } from "@/lib/utils";
import ReportTime from "../report-time";
import {
  BadgeCheckIcon,
  Clock4Icon,
  CreditCardIcon,
  DollarSignIcon,
  type LucideIcon,
  UserPlusIcon,
  XCircleIcon,
} from "lucide-react";

type ActivityConfig = {
  Icon: LucideIcon;
  classes: string;
};

const activityMap: Record<CustomerEvent["type"], ActivityConfig> = {
  user: {
    Icon: UserPlusIcon,
    classes: "bg-accent-violet/12 text-accent-violet",
  },
  subscription: {
    Icon: CreditCardIcon,
    classes: "bg-accent-blue/12 text-accent-blue",
  },
  payment: {
    Icon: DollarSignIcon,
    classes: "bg-accent-teal/12 text-accent-teal",
  },
  plan: {
    Icon: BadgeCheckIcon,
    classes: "bg-accent-amber/12 text-accent-amber",
  },
  cancellation: {
    Icon: XCircleIcon,
    classes: "bg-accent-rose/12 text-accent-rose",
  },
  trial: {
    Icon: Clock4Icon,
    classes: "bg-accent-rose/12 text-accent-rose",
  },
};

export default function ActivityRow({
  event: { customer, type, description, minutesAgo },
  compact = false,
}: {
  event: CustomerEvent;
  compact?: boolean;
}) {
  const { Icon, classes } = activityMap[type];

  return (
    <div
      className={cn(
        "flex items-center gap-2",
        !compact && "gap-3 py-2 first:pt-0 last:pb-0",
      )}
    >
      <div
        className={cn(
          "grid shrink-0 place-items-center rounded-full",
          compact ? "size-7" : "size-8 sm:size-9",
          classes,
        )}
      >
        <Icon size={compact ? 14 : 17} aria-hidden="true" />
      </div>
      <p
        className={cn(
          "min-w-0 flex-1 wrap-anywhere text-[13px] leading-5 text-muted-foreground",
          !compact && "sm:text-sm",
        )}
      >
        <span className="font-medium text-foreground">{customer}</span>{" "}
        {description}
      </p>
      <span className="shrink-0 text-right text-xs text-muted-foreground tabular-nums">
        <ReportTime minutesAgo={minutesAgo} showTime />
      </span>
    </div>
  );
}
