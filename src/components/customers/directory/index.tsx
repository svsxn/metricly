import { ChevronLeftIcon, ChevronRightIcon, ColumnsIcon } from "lucide-react";
import {
  Card,
  CardAction,
  CardActionLabel,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/card";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customers";
import CustomersTable from "../customers-table";

type Props = {
  customers: readonly Customer[];
  total: number;
  pageSize: number;
};

const pageClass =
  "flex h-8 w-7 items-center justify-center rounded-sm border text-sm min-[360px]:w-8";

export default function Directory({ customers, total, pageSize }: Props) {
  const pageCount = Math.ceil(total / pageSize);
  const firstPages = Array.from(
    { length: Math.min(pageCount, 3) },
    (_, i) => i + 1,
  );

  return (
    <Card className="col-span-full @container/directory">
      <CardHeader>
        <CardTitle>Customer Directory</CardTitle>
        <CardAction className="hidden items-center gap-4 @min-[26rem]/directory:flex">
          <Button
            disabled
            variant="outline"
            size="sm"
            className="min-h-9 rounded-sm lg:min-h-8"
          >
            <ColumnsIcon />
            Columns
          </Button>
          <button type="button" disabled>
            <CardActionLabel revealArrow>View archived</CardActionLabel>
          </button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <CustomersTable variant="directory" customers={customers} />
      </CardContent>
      <CardFooter className="flex-wrap justify-between gap-3">
        <p className="text-muted-foreground text-[13px]">
          Showing {customers.length ? 1 : 0} to {customers.length} of{" "}
          {formatNumber(total)} customers
        </p>
        {pageCount > 1 && (
          <div aria-hidden="true" className="flex gap-1 sm:gap-2">
            <div className={pageClass}>
              <ChevronLeftIcon className="size-4 text-muted-foreground/60" />
            </div>
            {firstPages.map((page) => (
              <div
                key={page}
                className={cn(
                  pageClass,
                  page === 1 && "border-primary/60 bg-primary/30",
                )}
              >
                {page}
              </div>
            ))}
            {pageCount > 4 && (
              <div className={cn(pageClass, "text-muted-foreground/60")}>
                ...
              </div>
            )}
            {pageCount > 3 && <div className={pageClass}>{pageCount}</div>}
            <div className={pageClass}>
              <ChevronRightIcon className="size-4" />
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
