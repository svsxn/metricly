"use client";

import { useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/card";
import type { Customer } from "@/types/customers";
import { defaultFilters, directoryPage, type Filters } from "@/lib/directory";
import { formatNumber } from "@/lib/format";
import CustomersTable from "../customers-table";
import Toolbar from "../toolbar";
import Pagination from "./pagination";

export default function Directory({
  accounts,
  filters,
  setFilters,
}: {
  accounts: readonly Customer[];
  filters: Filters;
  setFilters: (filters: Filters) => void;
}) {
  const [requestedPage, setPage] = useState(1);
  const resultsRef = useRef<HTMLSpanElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  function updateFilters(next: Filters) {
    setFilters(next);
    setPage(1);
  }
  const { rows, page, pageCount, start, end, total } = directoryPage(
    accounts,
    filters,
    requestedPage,
  );

  return (
    <Card className="col-span-full @container/directory gap-4">
      <CardHeader>
        <CardTitle>
          <span className="@max-[18rem]/directory:sr-only">Customer </span>
          <span className="@max-[18rem]/directory:capitalize">directory</span>
        </CardTitle>
        <span
          ref={resultsRef}
          tabIndex={-1}
          className="scroll-mt-8 rounded-sm text-xs tabular-nums text-muted-foreground @min-[32rem]/directory:text-[13px]"
          role="status"
        >
          {total
            ? `${formatNumber(start)}–${formatNumber(end)} of ${formatNumber(total)}`
            : "0 results"}
        </span>
      </CardHeader>
      <Toolbar filters={filters} onChange={updateFilters} searchRef={searchRef} />
      <CardContent>
        <CustomersTable
          key={JSON.stringify([filters, page])}
          variant="directory"
          customers={rows}
          onClear={() => {
            updateFilters(defaultFilters);
            searchRef.current?.focus();
          }}
        />
      </CardContent>
      {pageCount > 1 && (
        <CardFooter className="justify-center @min-[32rem]/directory:justify-between">
          <p className="hidden text-[13px] text-muted-foreground @min-[32rem]/directory:block">
            Page {page} of {formatNumber(pageCount)}
          </p>
          <Pagination
            page={page}
            count={pageCount}
            onChange={setPage}
            resultsRef={resultsRef}
          />
        </CardFooter>
      )}
    </Card>
  );
}
