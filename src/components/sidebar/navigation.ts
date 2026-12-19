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
  href?: string;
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
  },
  {
    Icon: Users2Icon,
    name: "Customers",
    href: "/dashboard/customers",
  },
  {
    Icon: CreditCardIcon,
    name: "Subscriptions",
  },
];

export const accountLinks: NavItem[] = [
  {
    Icon: SettingsIcon,
    name: "Settings",
  },
  {
    Icon: PlugIcon,
    name: "Integrations",
  },
  {
    Icon: FileTextIcon,
    name: "Billing",
  },
];
