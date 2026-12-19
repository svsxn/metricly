import Directory from "@/components/customers/directory";
import LifecycleStatus from "@/components/customers/lifecycle-status";
import PlanDistribution from "@/components/customers/plan-distribution";
import RecentEvents from "@/components/customers/recent-events";
import Toolbar from "@/components/customers/toolbar";
import Header from "@/components/header";
import Stats from "@/components/stats";
import {
  CUSTOMER_EVENTS,
  CUSTOMERS,
  PAGE_SIZE,
  TOTAL_CUSTOMERS,
} from "@/data/customers";
import { CUSTOMER_METRICS } from "@/data/stats";

export const metadata = { title: "Customers" };

export default function CustomersPage() {
  return (
    <>
      <Header
        title={metadata.title}
        description="Manage customer accounts, subscriptions, and lifecycle status."
      />
      <div className="grid grid-cols-1 gap-3 mt-4 sm:gap-4 sm:mt-6 @min-[34rem]/dashboard:grid-cols-2 @min-[66rem]/dashboard:grid-cols-3">
        <Stats data={CUSTOMER_METRICS} />
        <Toolbar />
        <Directory
          customers={CUSTOMERS.slice(0, PAGE_SIZE)}
          total={TOTAL_CUSTOMERS}
          pageSize={PAGE_SIZE}
        />
        <PlanDistribution />
        <LifecycleStatus />
        <RecentEvents events={CUSTOMER_EVENTS} />
      </div>
    </>
  );
}
