import { useId, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/utils";
import {
  RotateCcwIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import FilterSelect from "./filter-select";
import { SELECT_OPTIONS } from "./options";
import { Button } from "@/components/ui/button";
import { defaultFilters, type Filters } from "@/lib/directory";

export default function Toolbar({
  filters,
  onChange,
  searchRef,
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
  searchRef: RefObject<HTMLInputElement | null>;
}) {
  const [expanded, setExpanded] = useState(false);
  const controlsId = useId();
  const filtersRef = useRef<HTMLButtonElement>(null);
  const active = (["plan", "status", "sort"] as const).flatMap((key) => {
    if (filters[key] === defaultFilters[key]) return [];
    const option = SELECT_OPTIONS[key].find(
      (item) => item.value === filters[key],
    );
    return option ? [{ key, label: option.label }] : [];
  });
  const filtered = filters.query !== "" || active.length > 0;
  return (
    <div
      className="@container/toolbar"
      role="group"
      aria-label="Filter and sort customers"
    >
      <div className="flex flex-wrap items-center gap-2 @min-[43rem]/toolbar:flex-nowrap @min-[52rem]/toolbar:gap-3">
        <InputGroup className="min-h-10 min-w-0 flex-1 rounded-lg bg-background/50! lg:min-h-9 @min-[43rem]/toolbar:max-w-80">
          <InputGroupInput
            ref={searchRef}
            aria-label="Search customers"
            value={filters.query}
            onChange={(event) =>
              onChange({ ...filters, query: event.target.value })
            }
            placeholder="Search customers…"
            className="placeholder:text-muted-foreground md:text-[13px] @max-[19rem]/toolbar:placeholder:text-xs"
            type="search"
          />
          <InputGroupAddon>
            <SearchIcon className="text-muted-foreground" />
          </InputGroupAddon>
        </InputGroup>
        <Button
          ref={filtersRef}
          variant="outline"
          aria-label="Filters"
          aria-expanded={expanded}
          aria-controls={controlsId}
          className="min-h-10 bg-card! px-3 text-[13px] aria-expanded:bg-accent! aria-expanded:text-accent-foreground @min-[43rem]/toolbar:hidden"
          onClick={() => setExpanded(!expanded)}
        >
          <SlidersHorizontalIcon />
          <span className="@max-[19rem]/toolbar:sr-only">Filters</span>
          {active.length > 0 && (
            <span className="text-xs">{active.length}</span>
          )}
        </Button>
        <div
          id={controlsId}
          className={cn(
            "w-full grid-cols-2 gap-2 @min-[28rem]/toolbar:grid-cols-[1fr_1.15fr_1fr_auto] @min-[43rem]/toolbar:ml-auto @min-[43rem]/toolbar:grid @min-[43rem]/toolbar:w-auto @min-[43rem]/toolbar:grid-cols-[8rem_9rem_7.5rem_auto] @min-[52rem]/toolbar:gap-3 @min-[58rem]/toolbar:grid-cols-[9rem_10rem_8.5rem_auto]",
            expanded ? "grid motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1" : "hidden",
          )}
        >
          <FilterSelect
            label="Plan"
            value={filters.plan}
            onChange={(plan) => onChange({ ...filters, plan })}
            options={SELECT_OPTIONS.plan}
          />
          <FilterSelect
            label="Status"
            value={filters.status}
            onChange={(status) => onChange({ ...filters, status })}
            options={SELECT_OPTIONS.status}
          />
          <FilterSelect
            label="Sort"
            value={filters.sort}
            onChange={(sort) => onChange({ ...filters, sort })}
            options={SELECT_OPTIONS.sort}
          />
          <Button
            disabled={!filtered}
            onClick={(event) => {
              if (event.detail === 0) searchRef.current?.focus();
              onChange(defaultFilters);
            }}
            aria-label="Reset filters"
            variant="outline"
            className="min-h-10 gap-2 rounded-lg bg-transparent! px-3 text-[13px] hover:bg-muted! lg:min-h-9"
            title="Reset filters"
          >
            <RotateCcwIcon className="size-3.5" />
            <span className="@min-[28rem]/toolbar:@max-[47rem]/toolbar:hidden">
              Reset
            </span>
          </Button>
        </div>
      </div>
      {!expanded && active.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5 @min-[43rem]/toolbar:hidden">
          {active.map(({ key, label }) => (
            <Button
              key={key}
              variant="secondary"
              size="sm"
              className="h-8 gap-1.5 rounded-full text-xs"
              aria-label={`Remove ${label} filter`}
              onClick={({ currentTarget }) => {
                // Move focus before React unmounts the selected chip.
                const neighbor = currentTarget.nextElementSibling ??
                  currentTarget.previousElementSibling;
                const target = neighbor instanceof HTMLButtonElement
                  ? neighbor
                  : filtersRef.current;
                target?.focus({ preventScroll: true });
                onChange({ ...filters, [key]: defaultFilters[key] });
              }}
            >
              {label}
              <XIcon />
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
