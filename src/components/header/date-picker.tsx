"use client";

import * as React from "react";
import { format, parseISO, startOfMonth } from "date-fns";
import { REPORT_END } from "@/data/catalog";
import { CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const wideScreen = "(min-width: 48rem)";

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
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: startOfMonth(parseISO(REPORT_END)),
    to: parseISO(REPORT_END),
  });

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          id="date-picker-range"
          className="h-10 min-w-0 flex-1 justify-center rounded-sm px-1 text-xs font-normal transition-colors min-[360px]:text-sm sm:h-9 sm:flex-none sm:px-3"
        >
          <CalendarIcon />
          {date?.from ? (
            date.to ? (
              <>
                {format(date.from, "LLL dd")} - {format(date.to, "LLL dd, y")}
              </>
            ) : (
              format(date.from, "LLL dd, y")
            )
          ) : (
            <span>Pick a date</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label="Choose a date range"
        className="w-auto max-h-(--radix-popover-content-available-height) overflow-y-auto p-0"
        collisionPadding={8}
        align="start"
      >
        <Calendar
          mode="range"
          defaultMonth={date?.from}
          selected={date}
          onSelect={setDate}
          numberOfMonths={wide ? 2 : 1}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}
