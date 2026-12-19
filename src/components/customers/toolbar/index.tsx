import { DownloadIcon, SearchIcon } from "lucide-react";
import { Card } from "@/components/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import FilterSelect from "./filter-select";
import { SELECT_OPTIONS } from "./options";
import { Button } from "@/components/ui/button";

export default function Toolbar() {
  return (
    <Card className="col-span-full @container/toolbar">
      <div className="grid grid-cols-2 gap-2 @min-[34rem]/toolbar:grid-cols-[1fr_1.2fr_1fr_auto] @min-[34rem]/toolbar:gap-3 @min-[54rem]/toolbar:grid-cols-[minmax(12rem,1fr)_11rem_13rem_10rem_auto]">
        <InputGroup className="col-span-full min-h-10 rounded-sm lg:min-h-9 @min-[54rem]/toolbar:col-span-1 2xl:max-w-72 border-border bg-card!">
          <InputGroupInput
            aria-label="Search customers"
            placeholder="Search customers..."
            className="placeholder:text-muted-foreground"
          />
          <InputGroupAddon>
            <SearchIcon className="text-muted-foreground" />
          </InputGroupAddon>
        </InputGroup>
        <FilterSelect
          label="Plan"
          defaultValue="all"
          options={SELECT_OPTIONS.plan}
        />
        <FilterSelect
          label="Status"
          defaultValue="all"
          options={SELECT_OPTIONS.status}
        />
        <FilterSelect
          label="Sort"
          defaultValue="newest"
          options={SELECT_OPTIONS.sort}
        />
        <Button
          disabled
          variant="outline"
          className="min-h-10 rounded-sm bg-card! gap-2 px-3 lg:min-h-9"
        >
          <DownloadIcon />
          Export
        </Button>
      </div>
    </Card>
  );
}
