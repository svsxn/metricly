"use client";

import { Fragment, useId, useState } from "react";
import { ChevronDownIcon, SearchXIcon, TriangleAlertIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  getInitials,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import ReportTime from "@/components/dashboard/report-time";
import { CHANNEL_NAMES, isAtRisk } from "@/data/catalog";
import type { Customer } from "@/types/customers";
import styles from "./customers-table.module.css";

const statusStyles: Record<Customer["status"], string> = {
  Active: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
  Trial: "bg-amber-500/10 text-amber-800 dark:text-amber-300",
  Canceled: "bg-rose-500/10 text-rose-800 dark:text-rose-300",
};

function Status({
  customer,
  inline = false,
}: {
  customer: Customer;
  inline?: boolean;
}) {
  const { status } = customer;
  return (
    <span
      className={cn(
        inline ? styles.inlineStatus : "flex flex-col items-start gap-0.5",
      )}
    >
      <Badge
        className={cn(
          "gap-1.5 font-medium",
          statusStyles[status],
          inline
            ? "ml-2 h-4 rounded-none border-0 bg-transparent p-0"
            : "h-[22px] rounded-full px-2",
        )}
      >
        <span className="size-1.5 rounded-full bg-current" />
        {status}
      </Badge>
      {isAtRisk(customer) && (
        <span className="flex items-center gap-1 text-xs font-medium text-orange-700 dark:text-orange-300">
          <TriangleAlertIcon className="size-3" aria-hidden="true" />
          At risk
        </span>
      )}
    </span>
  );
}

const avatarColors = [
  "bg-violet-500/15 text-violet-800 dark:text-violet-300",
  "bg-blue-500/15 text-blue-800 dark:text-blue-300",
  "bg-teal-500/15 text-teal-800 dark:text-teal-300",
  "bg-rose-500/15 text-rose-800 dark:text-rose-300",
  "bg-amber-500/15 text-amber-800 dark:text-amber-300",
];

function Identity({ customer }: { customer: Customer }) {
  const { name, email, plan } = customer;
  const initials = getInitials(name);
  const colorIndex = (name.charCodeAt(0) + name.length) % avatarColors.length;
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={cn(
          styles.avatar,
          "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ring-1 ring-current/10 ring-inset @min-[40rem]/customers:size-9",
          avatarColors[colorIndex],
        )}
      >
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium" title={name}>
          {name}
        </p>
        <div className="mt-0.5 text-xs leading-4 text-muted-foreground">
          <p className={cn(styles.email, "truncate")} title={email}>
            {email}
          </p>
          <div className={styles.summary}>
            {plan}
            <Status customer={customer} inline />
          </div>
        </div>
      </div>
    </div>
  );
}

function Usage({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2 text-[13px] tabular-nums">
      <div className="h-1.5 w-16 @min-[65rem]/customers:w-20 min-w-0 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-linear-to-r from-primary to-accent-violet"
          style={{ width: `${value * 100}%` }}
        />
      </div>
      {formatPercent(value)}
    </div>
  );
}

function Details({ customer }: { customer: Customer }) {
  return (
    <div className="rounded-lg border border-accent-violet/20 bg-accent-violet/5 p-4 text-[13px] whitespace-normal motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-150">
      <p className="wrap-anywhere font-medium">{customer.name}</p>
      <p className="wrap-anywhere text-muted-foreground">{customer.email}</p>
      {isAtRisk(customer) && (
        <p className="mt-2 text-xs text-orange-700 dark:text-orange-300">
          No activity for at least 14 days
        </p>
      )}
      <dl className="mt-3 grid grid-cols-2 gap-3 @min-[25rem]/customers:grid-cols-3 @min-[42rem]/customers:grid-cols-5">
        <div>
          <dt className="mb-1 text-xs text-muted-foreground">Joined</dt>
          <dd>{formatDate(customer.joined)}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs text-muted-foreground">Last active</dt>
          <dd>
            <ReportTime minutesAgo={customer.lastActiveMinutesAgo} />
          </dd>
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
  onClear?: () => void;
};

export default function CustomersTable({ customers, variant, onClear }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const tableId = useId();
  const directory = variant === "directory";
  const columnCount = directory ? 8 : 6;

  return (
    <div className={styles.container}>
      <div className={styles.surface}>
        <Table
          className={cn(styles.table, directory && styles.directory)}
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
                <abbr
                  title="Monthly recurring revenue"
                  className="no-underline"
                >
                  MRR
                </abbr>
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
              const open = expanded === id;
              const detailsId = `${tableId}-${id}`;
              return (
                <Fragment key={id}>
                  <TableRow className={cn(styles.row, open && "border-b-0")}>
                    <TableCell>
                      <Identity customer={customer} />
                    </TableCell>
                    <TableCell className={styles.plan}>
                      <span className="text-[13px]">{plan}</span>
                    </TableCell>
                    <TableCell className={styles.status}>
                      <Status customer={customer} />
                    </TableCell>
                    <TableCell
                      className={cn(styles.money, "font-medium tabular-nums")}
                    >
                      {formatMoney(mrr)}
                    </TableCell>
                    {directory && (
                      <TableCell className={styles.usage}>
                        <Usage value={usage} />
                      </TableCell>
                    )}
                    <TableCell
                      className={cn(
                        styles.joined,
                        "text-[13px] text-muted-foreground",
                      )}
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
                        <ReportTime minutesAgo={lastActiveMinutesAgo} />
                      </TableCell>
                    )}
                    <TableCell className={styles.toggle}>
                      <button
                        type="button"
                        aria-label={`Details for ${customer.name}`}
                        aria-expanded={open}
                        aria-controls={open ? detailsId : undefined}
                        className="ml-auto flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors after:absolute after:inset-0 hover:bg-accent hover:text-accent-foreground aria-expanded:bg-accent aria-expanded:text-accent-foreground"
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
                      <TableCell colSpan={columnCount} className="pt-0 pb-3">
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
                  className="py-10 text-center text-muted-foreground whitespace-normal"
                >
                  <div className="flex flex-col items-center gap-2">
                    <SearchXIcon aria-hidden="true" className="size-5 text-muted-foreground" />
                    <p className="font-medium">
                      {onClear ? "No matching customers" : "No new customers in this period"}
                    </p>
                    {onClear && (
                      <Button variant="outline" onClick={onClear}>
                        {directory ? "Clear search and filters" : "Clear search"}
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
