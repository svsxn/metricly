import type { Activity } from "@/types/analytics";
import { formatTimeAgo } from "@/lib/format";
import {
  BadgeCheckIcon,
  Clock4Icon,
  CreditCardIcon,
  DollarSignIcon,
  type LucideIcon,
  UserIcon,
  XCircleIcon,
} from "lucide-react";

type ActivityConfig = {
  Icon: LucideIcon;
  title: string;
  classes: string;
};

const activityMap: Record<Activity["type"], ActivityConfig> = {
  user: {
    Icon: UserIcon,
    title: "New user signed up",
    classes: "bg-accent-violet",
  },
  subscription: {
    Icon: CreditCardIcon,
    title: "New subscription",
    classes: "bg-accent-blue",
  },
  payment: {
    Icon: DollarSignIcon,
    title: "Payment received",
    classes: "bg-accent-teal",
  },
  plan: {
    Icon: BadgeCheckIcon,
    title: "Plan upgraded",
    classes: "bg-accent-amber",
  },
  cancellation: {
    Icon: XCircleIcon,
    title: "Subscription canceled",
    classes: "bg-accent-rose",
  },
  trial: {
    Icon: Clock4Icon,
    title: "Trial started",
    classes: "bg-accent-rose",
  },
};

export default function ActivityRow({
  type,
  description,
  minutesAgo,
}: Activity) {
  const { Icon, title, classes } = activityMap[type];

  return (
    <div className="flex items-center justify-between gap-2 hover:bg-muted/50 transition-colors rounded-md p-1">
      <div className="flex min-w-0 gap-2 items-center">
        <div className={`p-1.5 rounded-full ${classes}`}>
          <Icon size={20} />
        </div>
        <div className="min-w-0 leading-tight wrap-anywhere">
          <span className="text-sm">{title}</span>
          <p className="text-muted-foreground text-[13px]">{description}</p>
        </div>
      </div>
      <span className="shrink-0 text-muted-foreground text-xs">
        {formatTimeAgo(minutesAgo)}
      </span>
    </div>
  );
}
