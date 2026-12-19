"use client";

import { Fragment, useId, useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
import { CHANNEL_NAMES, isAtRisk } from "@/data/catalog";
import type { Customer } from "@/types/customers";
import styles from "./customers-table.module.css";

const badgeClass = "px-1.5 rounded font-medium";

const planStyles: Record<Customer["plan"], string> = {
  Business: "bg-primary/25 text-primary dark:text-violet-300",
  Pro: "bg-blue-500/20 text-blue-800 dark:text-blue-300",
  Basic: "bg-muted/65 text-muted-foreground",
};

type DisplayStatus = Customer["status"] | "At risk";

const statusStyles: Record<DisplayStatus, string> = {
  "At risk": "bg-orange-500/20 text-orange-800 dark:text-orange-300",
  Active: "bg-emerald-500/20 text-emerald-900 dark:text-emerald-300",
  Trial: "bg-amber-500/20 text-amber-900 dark:text-amber-300",
  Canceled: "bg-red-500/20 text-red-800 dark:text-red-300",
};

const statusText = {
  "At risk": "text-orange-700 dark:text-orange-400",
  Active: "text-emerald-700 dark:text-emerald-400",
  Trial: "text-amber-700 dark:text-amber-400",
  Canceled: "text-red-700 dark:text-red-400",
};

const avatarColors = {
  Business: "bg-primary/20 text-violet-700 dark:text-violet-300",
  Pro: "bg-blue-500/15 text-blue-800 dark:text-blue-300",
  Basic: "bg-muted text-muted-foreground",
};

function Identity({
  name,
  email,
  plan,
  status,
}: Pick<Customer, "name" | "email" | "plan"> & { status: DisplayStatus }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={cn(
          styles.avatar,
          "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium",
          avatarColors[plan],
        )}
      >
        {getInitials(name)}
      </span>
      <div className="min-w-0">
        <p className="truncate font-medium">{name}</p>
        <div className="mt-0.5 text-xs leading-4 text-muted-foreground">
          <p className={cn(styles.email, "truncate")}>{email}</p>
          <div className={styles.summary}>
            {plan}{" "}
            <span className={cn(styles.inlineStatus, statusText[status])}>
              <span
                aria-hidden="true"
                className="mr-1.5 ml-0.5 text-muted-foreground"
              >
                ·
              </span>
              {status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Usage({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2 text-[13px] tabular-nums">
      <div className="h-1.5 w-16 min-w-0 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${value * 100}%` }}
        />
      </div>
      {formatPercent(value)}
    </div>
  );
}

function Details({ customer }: { customer: Customer }) {
  return (
    <div className="rounded-md border bg-background/50 px-3 py-3 text-[13px] whitespace-normal">
      <p className="wrap-anywhere font-medium">{customer.name}</p>
      <p className="wrap-anywhere text-muted-foreground">{customer.email}</p>
      {isAtRisk(customer) && (
        <p className="mt-2 text-xs text-orange-700 dark:text-orange-300">
          Active subscription · No activity for at least 14 days
        </p>
      )}
      <dl className="mt-3 grid grid-cols-2 gap-3 @min-[25rem]/customers:grid-cols-3 @min-[42rem]/customers:grid-cols-5">
        <div>
          <dt className="mb-1 text-xs text-muted-foreground">Joined</dt>
          <dd>{formatDate(customer.joined)}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs text-muted-foreground">Last active</dt>
          <dd>{formatTimeAgo(customer.lastActiveMinutesAgo)}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs text-muted-foreground">Active users</dt>
          <dd>{customer.activeUsers}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs text-muted-foreground">Channel</dt>
          <dd>{CHANNEL_NAMES[customer.channel]}</dd>
        </div>
        <div className="col-span-full @min-[25rem]/customers:col-span-1">
          <dt className="mb-1 text-xs text-muted-foreground">Usage</dt>
          <dd>
            <Usage value={customer.usage} />
          </dd>
        </div>
      </dl>
    </div>
  );
}

type Props = {
  customers: readonly Customer[];
  variant: "recent" | "directory";
};

export default function CustomersTable({ customers, variant }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const tableId = useId();
  const directory = variant === "directory";
  const columnCount = directory ? 8 : 6;

  return (
    <div className={styles.container}>
      <Table
        className={styles.table}
        aria-label={directory ? "Customer directory" : "Recent customers"}
      >
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead scope="col">Customer</TableHead>
            <TableHead scope="col" className={styles.plan}>
              Plan
            </TableHead>
            <TableHead scope="col" className={styles.status}>
              Status
            </TableHead>
            <TableHead scope="col" className={styles.money}>
              MRR
            </TableHead>
            {directory && (
              <TableHead scope="col" className={styles.usage}>
                Usage
              </TableHead>
            )}
            <TableHead scope="col" className={styles.joined}>
              Joined
            </TableHead>
            {directory && (
              <TableHead scope="col" className={styles.active}>
                Last active
              </TableHead>
            )}
            <TableHead scope="col" className={styles.toggle}>
              <span className="sr-only">Details</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => {
            const { id, plan, mrr, joined, usage, lastActiveMinutesAgo } =
              customer;
            const status = isAtRisk(customer) ? "At risk" : customer.status;
            const open = expanded === id;
            const detailsId = `${tableId}-${id}`;
            return (
              <Fragment key={id}>
                <TableRow className={cn(styles.row, open && "border-b-0")}>
                  <TableCell>
                    <Identity {...customer} status={status} />
                  </TableCell>
                  <TableCell className={styles.plan}>
                    <Badge className={cn(badgeClass, planStyles[plan])}>
                      {plan}
                    </Badge>
                  </TableCell>
                  <TableCell className={styles.status}>
                    <Badge className={cn(badgeClass, statusStyles[status])}>
                      {status}
                    </Badge>
                  </TableCell>
                  <TableCell className={cn(styles.money, "tabular-nums")}>
                    {formatMoney(mrr)}
                  </TableCell>
                  {directory && (
                    <TableCell className={styles.usage}>
                      <Usage value={usage} />
                    </TableCell>
                  )}
                  <TableCell
                    className={cn(styles.joined, "text-muted-foreground")}
                  >
                    {formatDate(joined)}
                  </TableCell>
                  {directory && (
                    <TableCell
                      className={cn(
                        styles.active,
                        "text-[13px] text-muted-foreground",
                      )}
                    >
                      {formatTimeAgo(lastActiveMinutesAgo)}
                    </TableCell>
                  )}
                  <TableCell className={styles.toggle}>
                    <button
                      type="button"
                      aria-label={`Details for ${customer.name}`}
                      aria-expanded={open}
                      aria-controls={open ? detailsId : undefined}
                      className="ml-auto mr-1 flex size-6 items-center justify-center rounded-sm text-muted-foreground after:absolute after:inset-0 aria-expanded:text-foreground"
                      onClick={() => setExpanded(open ? null : id)}
                    >
                      <ChevronDownIcon
                        aria-hidden="true"
                        className={cn(
                          "size-4 transition-transform",
                          open && "rotate-180",
                        )}
                      />
                    </button>
                  </TableCell>
                </TableRow>
                {open && (
                  <TableRow id={detailsId} className="hover:bg-transparent">
                    <TableCell colSpan={columnCount} className="px-0 pt-0 pb-3">
                      <Details customer={customer} />
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            );
          })}
          {!customers.length && (
            <TableRow>
              <TableCell
                colSpan={columnCount}
                className="py-8 text-center text-muted-foreground"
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
