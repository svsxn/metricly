import type { Activity } from "@/types/analytics";
import { formatTimeAgo } from "@/lib/format";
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
  title: string;
  classes: string;
};

export const activityMap: Record<Activity["type"], ActivityConfig> = {
  user: {
    Icon: UserPlusIcon,
    title: "New user signed up",
    classes: "bg-accent-violet/12 text-accent-violet",
  },
  subscription: {
    Icon: CreditCardIcon,
    title: "New subscription",
    classes: "bg-accent-blue/12 text-accent-blue",
  },
  payment: {
    Icon: DollarSignIcon,
    title: "Payment received",
    classes: "bg-accent-teal/12 text-accent-teal",
  },
  plan: {
    Icon: BadgeCheckIcon,
    title: "Plan upgraded",
    classes: "bg-accent-amber/12 text-accent-amber",
  },
  cancellation: {
    Icon: XCircleIcon,
    title: "Subscription canceled",
    classes: "bg-accent-rose/12 text-accent-rose",
  },
  trial: {
    Icon: Clock4Icon,
    title: "Trial started",
    classes: "bg-accent-rose/12 text-accent-rose",
  },
};

export default function ActivityRow({
  type,
  description,
  minutesAgo,
}: Activity) {
  const { Icon, title, classes } = activityMap[type];

  return (
    <div className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0">
      <div className="flex min-w-0 gap-3 items-center">
        <div
          className={`grid size-8 shrink-0 place-items-center rounded-full sm:size-9 ${classes}`}
        >
          <Icon size={17} aria-hidden="true" />
        </div>
        <div className="min-w-0 leading-5 wrap-anywhere">
          <span className="text-[13px] font-medium sm:text-sm">{title}</span>
          <p className="text-muted-foreground text-xs leading-[18px] sm:text-[13px]">
            {description}
          </p>
        </div>
      </div>
      <span className="shrink-0 text-muted-foreground text-xs">
        {formatTimeAgo(minutesAgo)}
      </span>
    </div>
  );
}
