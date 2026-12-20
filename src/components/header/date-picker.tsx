"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { format, parseISO, subMonths } from "date-fns";
import { useReport } from "@/components/dashboard/report-provider";
import { periodSummary, presets, shortPeriod, type Period } from "@/data/periods";
import { REPORT_END, REPORT_START } from "@/data/catalog";
import { CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const wideScreen = "(min-width: 48rem)";
const Calendar = dynamic(
  () => import("@/components/ui/calendar").then((module) => module.Calendar),
  {
    loading: () => (
      <div role="status" className="grid h-80 w-60 place-items-center text-sm text-muted-foreground md:w-[31rem]">
        Loading calendar…
      </div>
    ),
  },
);

function subscribe(onChange: () => void) {
  const media = window.matchMedia(wideScreen);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function DatePicker() {
  const wide = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(wideScreen).matches,
    () => false,
  );
  const {
    report: { range },
    setRange,
  } = useReport();
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<DateRange>();
  const [month, setMonth] = React.useState<Date>();
  const earliest = parseISO(REPORT_START);
  const latest = parseISO(REPORT_END);
  // Keep the requested month when switching between one and two calendars.
  const lastStart = wide ? subMonths(latest, 1) : latest;

  function choose({ from, to }: Period) {
    const first = parseISO(from);
    setDraft({ from: first, to: parseISO(to) });
    setMonth(first);
  }
  function apply() {
    if (!draft?.from || !draft.to) return;
    setRange({
      from: format(draft.from, "yyyy-MM-dd"),
      to: format(draft.to, "yyyy-MM-dd"),
    });
    setOpen(false);
  }
  const years = range.from.slice(0, 4) !== range.to.slice(0, 4);
  const label = years
    ? format(parseISO(range.from), "MMM d, yy") +
      " – " +
      format(parseISO(range.to), "MMM d, yy")
    : shortPeriod(range) + ", " + range.to.slice(0, 4);

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) choose(range);
        setOpen(next);
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          aria-label={`Date range, ${label}`}
          className="h-10 min-w-0 flex-1 justify-center gap-2 rounded-lg bg-card! px-1 text-xs font-medium hover:bg-muted! min-[390px]:text-[13px] sm:h-9 sm:flex-none sm:px-3.5"
        >
          <CalendarIcon className={years ? "max-[359px]:hidden" : ""} />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label="Choose a date range"
        className="w-auto max-h-(--radix-popover-content-available-height) max-w-[calc(100vw-1.5rem)] gap-0 overflow-hidden p-0"
        collisionPadding={8}
        align="start"
      >
        <div className="min-h-0 overflow-y-auto overscroll-contain px-3 pt-3">
          <div className="grid grid-cols-2 gap-1.5 md:grid-cols-4">
            {Object.entries(presets).map(([name, value]) => (
              <Button
                size="sm"
                key={name}
                onClick={() => choose(value)}
                variant="outline"
                aria-pressed={
                  draft?.from && draft.to
                    ? format(draft.from, "yyyy-MM-dd") === value.from &&
                      format(draft.to, "yyyy-MM-dd") === value.to
                    : false
                }
                className="h-8 px-2 text-xs aria-pressed:bg-accent! aria-pressed:text-accent-foreground"
              >
                {name}
              </Button>
            ))}
          </div>
          <Calendar
            mode="range"
            month={month && month > lastStart ? lastStart : month}
            onMonthChange={setMonth}
            startMonth={earliest}
            endMonth={latest}
            disabled={[{ before: earliest }, { after: latest }]}
            showOutsideDays={false}
            selected={draft}
            onSelect={(_, date) =>
              setDraft((current) => {
                if (!current?.from || current.to) return { from: date };
                return date < current.from
                  ? { from: date, to: current.from }
                  : { from: current.from, to: date };
              })
            }
            numberOfMonths={wide ? 2 : 1}
            className="mx-auto px-0 py-3 [--cell-size:2.125rem]"
            autoFocus
          />
        </div>
        <div className="flex shrink-0 items-center justify-between gap-2 border-t p-3">
          <span
            aria-live="polite"
            className="max-w-32 text-xs text-balance text-muted-foreground md:max-w-none"
          >
            {draft?.from && draft.to
              ? periodSummary({
                  from: format(draft.from, "yyyy-MM-dd"),
                  to: format(draft.to, "yyyy-MM-dd"),
                })
              : "Pick an end date"}
          </span>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-8"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              className="h-8"
              disabled={!draft?.to}
              onClick={apply}
            >
              Apply
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
