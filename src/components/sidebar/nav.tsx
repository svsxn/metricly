import {
  ArrowUpRightIcon,
  ActivityIcon,
  ChartPieIcon,
  ChartNoAxesColumnIcon,
  ChevronDownIcon,
  CreditCardIcon,
  FileTextIcon,
  LayoutGridIcon,
  PlugIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import ActivityHistory from "@/components/dashboard/activity-history";
import ChannelReport from "@/components/dashboard/acquisition-channels/report";
import NavLink from "./nav-item";

const upcoming = [
  ["Analytics", ChartNoAxesColumnIcon],
  ["Subscriptions", CreditCardIcon],
  ["Integrations", PlugIcon],
  ["Billing", FileTextIcon],
  ["Settings", SettingsIcon],
] as const;

const heading =
  "mb-2 px-3 text-[11px] font-semibold tracking-[0.1em] text-muted-foreground uppercase";
const item =
  "flex w-full min-h-11 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

export default function Nav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav
      aria-label="Dashboard"
      className="space-y-7 [@media(max-height:850px)]:space-y-4 [&_svg]:size-[18px] [&_svg]:stroke-[1.8]"
    >
      <div>
        <h2 className={heading}>Workspace</h2>
        <div className="space-y-1">
          <NavLink name="Overview" href="/dashboard" onNavigate={onNavigate}>
            <LayoutGridIcon />
          </NavLink>
          <NavLink
            name="Customers"
            href="/dashboard/customers"
            onNavigate={onNavigate}
          >
            <UsersIcon />
          </NavLink>
        </div>
      </div>
      <div>
        <h2 className={heading}>Reports</h2>
        <ActivityHistory>
          <button className={item} type="button">
            <ActivityIcon />
            Activity <ArrowUpRightIcon className="ml-auto size-3.5!" />
          </button>
        </ActivityHistory>
        <ChannelReport>
          <button className={item} type="button">
            <ChartPieIcon />
            Acquisition <ArrowUpRightIcon className="ml-auto size-3.5!" />
          </button>
        </ChannelReport>
      </div>
      <details className="group border-t pt-3">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-lg px-3 text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground [&::-webkit-details-marker]:hidden">
          Coming soon
          <ChevronDownIcon className="ml-auto size-4! transition-transform group-open:rotate-180" />
        </summary>
        <ul className="space-y-3 px-3 pt-2 text-[13px] text-muted-foreground">
          {upcoming.map(([name, Icon]) => (
            <li key={name} className="flex items-center gap-3">
              <Icon className="size-4!" />
              {name}
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
