import { RotateCcwIcon, SearchIcon } from "lucide-react";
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
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
}) {
  const filtered =
    filters.query !== "" ||
    filters.plan !== "all" ||
    filters.status !== "all" ||
    filters.sort !== "newest";
  return (
    <div
      className="@container/toolbar"
      role="group"
      aria-label="Filter and sort customers"
    >
      <div className="grid grid-cols-2 gap-2 @min-[28rem]/toolbar:grid-cols-[1fr_1.15fr_1fr_auto] @min-[43rem]/toolbar:grid-cols-[minmax(12rem,1fr)_8rem_9rem_7.5rem_auto] @min-[52rem]/toolbar:gap-3 @min-[58rem]/toolbar:grid-cols-[minmax(14rem,1fr)_9rem_10rem_8.5rem_auto]">
        <InputGroup className="col-span-full min-h-10 rounded-lg bg-background/50! lg:min-h-9 @min-[43rem]/toolbar:col-span-1 @min-[43rem]/toolbar:max-w-80">
          <InputGroupInput
            aria-label="Search customers"
            value={filters.query}
            onChange={(event) =>
              onChange({ ...filters, query: event.target.value })
            }
            placeholder="Search customers…"
            className="placeholder:text-muted-foreground md:text-[13px]"
            type="search"
          />
          <InputGroupAddon>
            <SearchIcon className="text-muted-foreground" />
          </InputGroupAddon>
        </InputGroup>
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
          onClick={() => onChange(defaultFilters)}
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
  );
}
