import {
  ChartNoAxesColumnIcon,
  CreditCardIcon,
  FileTextIcon,
  HomeIcon,
  type LucideIcon,
  PlugIcon,
  SettingsIcon,
  Users2Icon,
} from "lucide-react";

export type NavItem = {
  Icon: LucideIcon;
  name: string;
  href: string;
};

export const primaryLinks: NavItem[] = [
  {
    Icon: HomeIcon,
    name: "Overview",
    href: "/dashboard",
  },
  {
    Icon: ChartNoAxesColumnIcon,
    name: "Analytics",
    href: "/dashboard/analytics",
  },
  {
    Icon: Users2Icon,
    name: "Customers",
    href: "/dashboard/customers",
  },
  {
    Icon: CreditCardIcon,
    name: "Subscriptions",
    href: "/dashboard/subscriptions",
  },
];

export const accountLinks: NavItem[] = [
  {
    Icon: SettingsIcon,
    name: "Settings",
    href: "/dashboard/settings",
  },
  {
    Icon: PlugIcon,
    name: "Integrations",
    href: "/dashboard/integrations",
  },
  {
    Icon: FileTextIcon,
    name: "Billing",
    href: "/dashboard/billing",
  },
];
