import AcquisitionChannels from "@/components/dashboard/acquisition-channels";
import OverTime from "@/components/dashboard/over-time-charts";
import RecentActivity from "@/components/dashboard/recent-activity";
import RecentCustomers from "@/components/dashboard/recent-customers";
import Header from "@/components/header";
import Stats from "@/components/stats";
import { PAGE_SIZE } from "@/data/catalog";
import { CUSTOMERS } from "@/data/customers";
import {
  ACTIVE_USERS,
  ACTIVITIES,
  CHANNELS,
  MONTHLY_METRICS,
} from "@/data/overview";
import { OVERVIEW_METRICS } from "@/data/stats";

export const metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <>
      <Header
        title={metadata.title}
        description="Welcome back, Sebastian. Here's what's happening with your business."
      />
      <div className="grid grid-cols-1 gap-3 mt-4 sm:gap-4 sm:mt-6 @min-[46rem]/dashboard:grid-cols-2">
        <Stats data={OVERVIEW_METRICS} />
        <OverTime series="revenue" data={MONTHLY_METRICS} />
        <OverTime series="users" data={MONTHLY_METRICS} />
        <RecentActivity activities={ACTIVITIES} />
        <AcquisitionChannels channels={CHANNELS} total={ACTIVE_USERS} />
        <RecentCustomers customers={CUSTOMERS.slice(0, PAGE_SIZE)} />
      </div>
    </>
  );
}
