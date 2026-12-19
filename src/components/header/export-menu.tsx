import { DownloadIcon } from "lucide-react";
import { useReport } from "@/components/dashboard/report-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { matchingCustomers, type Filters } from "@/lib/directory";
import {
  activityCsv,
  channelCsv,
  customerCsv,
  dailyCsv,
  summaryCsv,
} from "@/lib/exports";
import { formatNumber } from "@/lib/format";

function download(name: string, csv: string) {
  const file = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(file);
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export default function ExportMenu({ filters }: { filters?: Filters }) {
  const { report } = useReport();
  const { from, to } = report.range;
  const rows = filters
    ? matchingCustomers(report.accounts, filters)
    : undefined;
  const actions = [
    ...(rows
      ? [
          {
            label: "Matching customers",
            name: "customers",
            count: rows.length,
            build: () => customerCsv(rows, to),
          },
        ]
      : []),
    {
      label: "Report summary",
      name: "summary",
      count: 2,
      build: () => summaryCsv(report),
    },
    {
      label: "Daily balances",
      name: "daily",
      count: report.points.length,
      build: () => dailyCsv(report),
    },
    {
      label: "Acquisition channels",
      name: "channels",
      count: report.channels.length,
      build: () => channelCsv(report),
    },
    {
      label: "Activity",
      name: "activity",
      count: report.events.length,
      build: () => activityCsv(report),
    },
  ];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Export"
          className="size-10 rounded-sm p-0 transition-colors sm:h-9 sm:w-auto sm:px-3"
        >
          <DownloadIcon />
          <span className="hidden sm:inline">Export</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Download CSV
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {actions.map(({ label, name, count, build }) => (
          <DropdownMenuItem
            key={name}
            disabled={count === 0}
            className="min-h-10 cursor-pointer justify-between"
            onSelect={() =>
              download(`metricly-${name}-${from}-${to}.csv`, build())
            }
          >
            {label}
            <span className="text-xs text-muted-foreground">
              {formatNumber(count)} {count === 1 ? "row" : "rows"}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
