import type { ReactNode } from "react";
import { MoreHorizontalIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatDate,
  formatMoney,
  formatPercent,
  formatTimeAgo,
  getInitials,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customers";
import styles from "./customers-table.module.css";

const badgeClass = "p-1 rounded-[3px] font-semibold";

const planStyles: Record<Customer["plan"], string> = {
  Business: "bg-primary/25 text-primary dark:text-violet-300",
  Pro: "bg-blue-500/20 text-blue-800 dark:text-blue-300",
  Basic: "bg-muted/65 text-muted-foreground",
};

const statusStyles: Record<Customer["status"], string> = {
  Active: "bg-emerald-500/20 text-emerald-900 dark:text-emerald-300",
  Trial: "bg-amber-500/20 text-amber-900 dark:text-amber-300",
  Canceled: "bg-red-500/20 text-red-800 dark:text-red-300",
};

function CustomerIdentity({ name, email }: Pick<Customer, "name" | "email">) {
  return (
    <div className="flex items-center gap-2 leading-tight">
      <div
        aria-hidden="true"
        className="flex items-center justify-center text-xs size-7 shrink-0 bg-primary rounded-full"
      >
        {getInitials(name)}
      </div>
      <div>
        <p>{name}</p>
        <p className="text-muted-foreground">{email}</p>
      </div>
    </div>
  );
}

function CustomerActions({ name }: Pick<Customer, "name">) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label={`Actions for ${name}`}
          variant="ghost"
          size="icon"
          className="size-10 lg:size-8"
        >
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem disabled>Edit</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled variant="destructive">
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type Column = {
  header: string;
  className?: string;
  cellClassName?: string;
  compact?: "identity" | "email" | "actions";
  render: (customer: Customer) => ReactNode;
};

const billingColumns: Column[] = [
  {
    header: "Plan",
    render: ({ plan }) => (
      <Badge className={cn(badgeClass, planStyles[plan])}>{plan}</Badge>
    ),
  },
  {
    header: "Status",
    render: ({ status }) => (
      <Badge className={cn(badgeClass, statusStyles[status])}>{status}</Badge>
    ),
  },
  { header: "MRR", render: ({ mrr }) => formatMoney(mrr) },
];

const joined: Column = {
  header: "Joined",
  cellClassName: "text-muted-foreground",
  render: (customer) => formatDate(customer.joined),
};

const actions: Column = {
  header: "Actions",
  className: "text-right",
  compact: "actions",
  render: ({ name }) => <CustomerActions name={name} />,
};

const recent: Column[] = [
  {
    header: "Customer",
    compact: "identity",
    cellClassName: "font-medium",
    render: ({ name }) => name,
  },
  {
    header: "Email",
    compact: "email",
    cellClassName: "text-muted-foreground",
    render: ({ email }) => email,
  },
  ...billingColumns,
  joined,
  actions,
];

const directory: Column[] = [
  {
    header: "Customer",
    compact: "identity",
    cellClassName: "font-medium",
    render: ({ name, email }) => <CustomerIdentity name={name} email={email} />,
  },
  ...billingColumns,
  {
    header: "Usage",
    render: ({ usage }) => (
      <div className="flex items-center gap-2">
        <div
          className={cn(
            styles.bar,
            "w-24 h-2 rounded-full bg-muted overflow-hidden",
          )}
        >
          <div
            className="h-full bg-primary"
            style={{ width: `${usage * 100}%` }}
          />
        </div>
        <p className="text-[13px] text-muted-foreground">
          {formatPercent(usage)}
        </p>
      </div>
    ),
  },
  joined,
  {
    header: "Last active",
    render: ({ lastActiveMinutesAgo }) => (
      <div className="flex items-center gap-2">
        <div className="size-2 rounded-full bg-emerald-500" />
        <p className="text-[13px] text-muted-foreground">
          {formatTimeAgo(lastActiveMinutesAgo)}
        </p>
      </div>
    ),
  },
  actions,
];

type Props = {
  customers: readonly Customer[];
  variant: "recent" | "directory";
};

export default function CustomersTable({ customers, variant }: Props) {
  const columns = variant === "recent" ? recent : directory;

  return (
    <div className={styles.container}>
      <Table
        role="table"
        className={styles.table}
        aria-label={
          variant === "recent" ? "Recent customers" : "Customer directory"
        }
      >
        <TableHeader role="rowgroup">
          <TableRow role="row" className="hover:bg-transparent">
            {columns.map(({ header, className }) => (
              <TableHead
                key={header}
                role="columnheader"
                scope="col"
                className={cn("h-8 px-1 text-muted-foreground", className)}
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody role="rowgroup">
          {customers.map((customer) => (
            <TableRow key={customer.id} role="row" className={styles[variant]}>
              {columns.map(
                ({ header, className, cellClassName, compact, render }) => (
                  <TableCell
                    key={header}
                    role="cell"
                    className={cn(
                      "py-1",
                      className,
                      cellClassName,
                      compact && styles[compact],
                    )}
                  >
                    {!compact && (
                      <span className={styles.label} aria-hidden="true">
                        {header}
                      </span>
                    )}
                    {render(customer)}
                  </TableCell>
                ),
              )}
            </TableRow>
          ))}
          {customers.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="col-span-full text-center text-muted-foreground"
              >
                No customers found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
