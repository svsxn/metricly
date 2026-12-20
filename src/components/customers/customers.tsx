"use client";
import { useReport } from "@/components/dashboard/report-provider";
import { formatDate } from "@/lib/format";
import { useMemo, useState } from "react";
import { defaultFilters, matchingCustomers } from "@/lib/directory";
import Directory from "@/components/customers/directory";
import LifecycleStatus from "@/components/customers/lifecycle-status";
import PlanDistribution from "@/components/customers/plan-distribution";
import RecentEvents from "@/components/customers/recent-events";
import Header from "@/components/header";
import Stats from "@/components/stats";
export default function Customers() {
  const {
    report: { accounts, metrics, plans, statuses, events, range },
  } = useReport();
  const [filters, setFilters] = useState(defaultFilters);
  const matches = useMemo(
    () => matchingCustomers(accounts, filters),
    [accounts, filters],
  );
  return (
    <>
      <Header
        title="Customers"
        matches={matches}
        description={`Accounts and subscriptions as of ${formatDate(range.to)}.`}
      />
      <div className="grid grid-cols-1 gap-3 mt-4 sm:gap-4 sm:mt-6 2xl:gap-5 @min-[34rem]/dashboard:grid-cols-2 @min-[66rem]/dashboard:grid-cols-3">
        <Stats data={metrics.customers} />
        <Directory
          key={range.to}
          matches={matches}
          filters={filters}
          setFilters={setFilters}
        />
        <PlanDistribution counts={plans} />
        <LifecycleStatus counts={statuses} />
        <RecentEvents events={events} />
      </div>
    </>
  );
}
