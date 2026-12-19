import type { Customer } from "@/types/customers";
import {
  BriefcaseIcon,
  CheckCircle2Icon,
  Clock3Icon,
  CrownIcon,
  type LucideIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  UserIcon,
  XCircleIcon,
} from "lucide-react";

export type SelectOption<T extends string> = {
  label: string;
  value: T;
  icon: LucideIcon;
};

export const SELECT_OPTIONS = {
  plan: [
    { label: "All plans", value: "all", icon: BriefcaseIcon },
    { label: "Basic", value: "Basic", icon: UserIcon },
    { label: "Pro", value: "Pro", icon: CheckCircle2Icon },
    { label: "Business", value: "Business", icon: CrownIcon },
  ],
  status: [
    { label: "All statuses", value: "all", icon: BriefcaseIcon },
    { label: "Active", value: "Active", icon: CheckCircle2Icon },
    { label: "Trial", value: "Trial", icon: Clock3Icon },
    { label: "Canceled", value: "Canceled", icon: XCircleIcon },
  ],
  sort: [
    { label: "Newest", value: "newest", icon: TrendingUpIcon },
    { label: "Oldest", value: "oldest", icon: TrendingDownIcon },
  ],
} satisfies {
  plan: SelectOption<Customer["plan"] | "all">[];
  status: SelectOption<Customer["status"] | "all">[];
  sort: SelectOption<"newest" | "oldest">[];
};
