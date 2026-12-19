import { ListRestartIcon, SearchIcon } from "lucide-react";
import { Card } from "@/components/card";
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
    <Card className="col-span-full @container/toolbar">
      <div className="grid grid-cols-2 gap-2 @min-[34rem]/toolbar:grid-cols-[1fr_1.2fr_1fr_auto] @min-[34rem]/toolbar:gap-3 @min-[54rem]/toolbar:grid-cols-[minmax(12rem,1fr)_11rem_13rem_10rem_auto]">
        <InputGroup className="col-span-full min-h-10 rounded-sm lg:min-h-9 @min-[54rem]/toolbar:col-span-1 2xl:max-w-72 border-border bg-card!">
          <InputGroupInput
            aria-label="Search customers"
            value={filters.query}
            onChange={(event) =>
              onChange({ ...filters, query: event.target.value })
            }
            placeholder="Search customers..."
            className="placeholder:text-muted-foreground"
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
          className="min-h-10 rounded-sm bg-card! gap-2 px-3 lg:min-h-9"
        >
          <ListRestartIcon />
          Reset
        </Button>
      </div>
    </Card>
  );
}
