"use client";
import { useReport } from "./report-provider";
import AcquisitionChannels from "@/components/dashboard/acquisition-channels";
import OverTime from "@/components/dashboard/over-time-charts";
import RecentActivity from "@/components/dashboard/recent-activity";
import RecentCustomers from "@/components/dashboard/recent-customers";
import Header from "@/components/header";
import Stats from "@/components/stats";
import { PAGE_SIZE } from "@/data/catalog";
export default function Overview() {
  const { report } = useReport();
  const { metrics, points, channels, recent, range, events } = report;
  const key = range.from + range.to;
  return (
    <>
      <Header
        title="Overview"
        description="Welcome back, Sebastian. Here's what's happening with your business."
      />
      <div
        key={key}
        className="grid grid-cols-1 gap-3 mt-4 sm:gap-4 sm:mt-6 @min-[46rem]/dashboard:grid-cols-2"
      >
        <Stats data={metrics.overview} />
        <OverTime series="revenue" data={points} range={range} />
        <OverTime series="users" data={points} range={range} />
        <RecentActivity activities={events} />
        <AcquisitionChannels
          channels={channels}
          total={metrics.current.users}
        />
        <RecentCustomers customers={recent.slice(0, PAGE_SIZE)} />
      </div>
    </>
  );
}
