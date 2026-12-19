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

const badgeClass = "p-1 rounded-[3px] font-semibold";

const planStyles: Record<Customer["plan"], string> = {
  Business: "bg-primary/25 text-primary",
  Pro: "bg-blue-500/25 text-blue-400",
  Basic: "bg-muted/65 text-muted-foreground",
};

const statusStyles: Record<Customer["status"], string> = {
  Active: "bg-emerald-500/25 text-emerald-400",
  Trial: "bg-amber-500/25 text-amber-400",
  Canceled: "bg-red-500/25 text-red-400",
};

function CustomerIdentity({ name, email }: Pick<Customer, "name" | "email">) {
  return (
    <div className="flex items-center gap-2 leading-tight">
      <div
        aria-hidden="true"
        className="flex items-center justify-center text-xs size-7 bg-primary rounded-full"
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
          className="size-5"
        >
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type Column = {
  header: string;
  className?: string;
  cellClassName?: string;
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
  className: "hidden md:table-cell",
  cellClassName: "text-muted-foreground",
  render: (customer) => formatDate(customer.joined),
};

const actions: Column = {
  header: "Actions",
  className: "hidden sm:table-cell text-right",
  render: ({ name }) => <CustomerActions name={name} />,
};

const recent: Column[] = [
  {
    header: "Customer",
    cellClassName: "font-medium",
    render: ({ name }) => name,
  },
  {
    header: "Email",
    className: "hidden md:table-cell",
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
    cellClassName: "font-medium",
    render: ({ name, email }) => <CustomerIdentity name={name} email={email} />,
  },
  ...billingColumns,
  {
    header: "Usage",
    render: ({ usage }) => (
      <div className="flex items-center gap-2">
        <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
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
    <Table
      aria-label={
        variant === "recent" ? "Recent customers" : "Customer directory"
      }
    >
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map(({ header, className }) => (
            <TableHead
              key={header}
              scope="col"
              className={cn("h-8 px-1 text-muted-foreground", className)}
            >
              {header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer) => (
          <TableRow key={customer.id}>
            {columns.map(({ header, className, cellClassName, render }) => (
              <TableCell
                key={header}
                className={cn("py-1", className, cellClassName)}
              >
                {render(customer)}
              </TableCell>
            ))}
          </TableRow>
        ))}
        {customers.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="text-center text-muted-foreground"
            >
              No customers found
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
