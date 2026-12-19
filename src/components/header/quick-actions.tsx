import {
  BellIcon,
  SearchIcon,
  SunIcon,
  MoonIcon,
  MonitorIcon,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
import ActivityHistory from "@/components/dashboard/activity-history";
import ReportDialog from "@/components/dashboard/report-dialog";
import { useReport } from "@/components/dashboard/report-provider";
import CustomersTable from "@/components/customers/customers-table";
import Pagination from "@/components/customers/directory/pagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { defaultFilters, directoryPage } from "@/lib/directory";
import { formatNumber, formatDate } from "@/lib/format";

function SearchResults() {
  const {
    report: { accounts },
  } = useReport();
  const [query, setQuery] = useState("");
  const [requestedPage, setPage] = useState(1);
  const { rows, page, pageCount, start, end, total } = directoryPage(
    accounts,
    { ...defaultFilters, query },
    requestedPage,
  );
  return (
    <div className="space-y-3">
      <Input
        aria-label="Find a customer"
        placeholder="Search by name or email…"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setPage(1);
        }}
      />
      <p role="status" className="text-xs text-muted-foreground">
        {formatNumber(start)}–{formatNumber(end)} of {formatNumber(total)}
      </p>
      <CustomersTable
        key={query + ":" + page}
        customers={rows}
        variant="recent"
      />
      {pageCount > 1 && (
        <div className="flex justify-center">
          <Pagination page={page} count={pageCount} onChange={setPage} />
        </div>
      )}
    </div>
  );
}

function Profile() {
  const { theme, setTheme } = useTheme();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Profile and appearance"
          className="grid size-8 place-items-center rounded-full bg-accent text-sm"
        >
          S
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label="Profile and appearance"
        className="w-60 p-4"
      >
        <div>
          <p className="font-medium">Sebastian</p>
          <p className="text-xs text-muted-foreground">
            Metricly demo workspace
          </p>
        </div>
        <div className="border-t pt-3">
          <p className="mb-2 text-xs text-muted-foreground">Appearance</p>
          {(
            [
              ["dark", MoonIcon],
              ["light", SunIcon],
              ["system", MonitorIcon],
            ] as const
          ).map(([name, Icon]) => (
            <Button
              key={name}
              variant="ghost"
              aria-pressed={name === theme}
              className="w-full justify-start capitalize aria-pressed:bg-accent"
              onClick={() => setTheme(name)}
            >
              <Icon />
              {name}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function QuickActions() {
  const {
    report: { range },
  } = useReport();
  return (
    <div className="flex items-center gap-0.5 sm:gap-2 lg:gap-3">
      <ReportDialog
        title="Find a customer"
        description={`All accounts as of ${formatDate(range.to)}`}
        trigger={
          <Button
            variant="ghost"
            size="icon"
            className="size-9"
            aria-label="Find a customer"
          >
            <SearchIcon className="size-5" />
          </Button>
        }
      >
        <SearchResults />
      </ReportDialog>
      <ActivityHistory>
        <Button
          variant="ghost"
          size="icon"
          className="size-9"
          aria-label="Activity updates"
        >
          <BellIcon className="size-5" />
        </Button>
      </ActivityHistory>
      <Profile />
    </div>
  );
}
