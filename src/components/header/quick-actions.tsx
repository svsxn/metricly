import {
  CheckIcon,
  BellIcon,
  ChevronDownIcon,
  SearchIcon,
  SunIcon,
  MoonIcon,
  MonitorIcon,
} from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";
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
import { defaultFilters, directoryPage, matchingCustomers } from "@/lib/directory";
import { formatNumber, formatDate } from "@/lib/format";

function SearchResults() {
  const {
    report: { accounts },
  } = useReport();
  const [query, setQuery] = useState("");
  const [requestedPage, setPage] = useState(1);
  const resultsRef = useRef<HTMLParagraphElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matches = useMemo(
    () => matchingCustomers(accounts, { ...defaultFilters, query }),
    [accounts, query],
  );
  const { rows, page, pageCount, start, end, total } =
    directoryPage(matches, requestedPage);
  return (
    <div className="space-y-3">
      <Input
        ref={inputRef}
        aria-label="Find a customer"
        placeholder="Search by name or email…"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setPage(1);
        }}
      />
      <p
        role="status"
        ref={resultsRef}
        tabIndex={-1}
        className="scroll-mt-16 rounded-sm text-xs text-muted-foreground"
      >
        {total
          ? `${formatNumber(start)}–${formatNumber(end)} of ${formatNumber(total)}`
          : "0 results"}
      </p>
      <CustomersTable
        key={query + ":" + page}
        customers={rows}
        variant="recent"
        onClear={() => {
          setQuery("");
          setPage(1);
          inputRef.current?.focus();
        }}
      />
      {pageCount > 1 && (
        <div className="flex justify-center">
          <Pagination
            page={page}
            count={pageCount}
            onChange={setPage}
            resultsRef={resultsRef}
          />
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
          className="flex items-center gap-2.5 rounded-full text-sm font-medium"
        >
          <span className="grid size-8 place-items-center rounded-full bg-linear-to-br from-violet-400 to-indigo-600 text-sm font-semibold text-white ring-1 ring-white/20 ring-inset sm:size-9">
            S
          </span>
          <span className="hidden sm:inline">Sebastian</span>
          <ChevronDownIcon className="hidden size-4 text-muted-foreground sm:block" />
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
              className="w-full justify-start capitalize aria-pressed:bg-accent aria-pressed:text-accent-foreground"
              onClick={() => setTheme(name)}
            >
              <Icon />
              {name}
              {name === theme && <CheckIcon aria-hidden="true" className="ml-auto" />}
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
  const search = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function findCustomer(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.defaultPrevented ||
        event.repeat
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest("input,textarea,select,[contenteditable]")
      )
        return;
      if (
        document.querySelector('[role="dialog"],[role="menu"],[role="listbox"]')
      )
        return;
      event.preventDefault();
      search.current?.click();
    }
    window.addEventListener("keydown", findCustomer);
    return () => window.removeEventListener("keydown", findCustomer);
  }, []);
  return (
    <div className="flex min-w-0 flex-1 items-center justify-end gap-0.5 text-foreground sm:gap-3 lg:gap-4">
      <ReportDialog
        title="Find a customer"
        description={`All accounts as of ${formatDate(range.to)}`}
        trigger={
          <Button
            variant="ghost"
            size="icon"
            ref={search}
            aria-keyshortcuts="/"
            className="size-10 gap-2.5 text-muted-foreground sm:mr-auto sm:h-9 sm:w-auto sm:justify-start sm:rounded-md sm:px-2 sm:text-[13px] sm:font-normal"
            aria-label="Find a customer"
          >
            <SearchIcon className="size-[18px]" />
            <span className="hidden sm:inline">Search customers…</span>
            <kbd className="ml-1 hidden h-5 min-w-5 rounded border bg-card px-1 text-center font-sans text-xs leading-[18px] sm:block">
              /
            </kbd>
          </Button>
        }
      >
        <SearchResults />
      </ReportDialog>
      <ActivityHistory>
        <Button
          variant="ghost"
          size="icon"
          className="size-10 text-muted-foreground"
          aria-label="Activity updates"
        >
          <BellIcon className="size-5" />
        </Button>
      </ActivityHistory>
      <span className="mx-2 hidden h-5 w-px bg-border min-[360px]:block sm:mx-0" />
      <Profile />
    </div>
  );
}
