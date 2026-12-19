import type { ReactNode } from "react";
import { ReportProvider } from "@/components/dashboard/report-provider";
import Sidebar from "@/components/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col lg:flex-row">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-card focus:p-3"
      >
        Skip to content
      </a>
      <Sidebar />
      <main
        id="main"
        tabIndex={-1}
        className="@container/dashboard min-w-0 flex-1 p-4 outline-none sm:p-6"
      >
        <ReportProvider>{children}</ReportProvider>
      </main>
    </div>
  );
}
