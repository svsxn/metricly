import type { ReactNode } from "react";
import { ReportProvider } from "@/components/dashboard/report-provider";
import DashboardShell from "@/components/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ReportProvider>
      <DashboardShell>
        <main
          id="main"
          tabIndex={-1}
          className="@container/dashboard mx-auto max-w-[108rem] p-4 pt-5 pb-10 outline-none sm:p-6 sm:pb-12 xl:p-8 xl:pt-7"
        >
          {children}
        </main>
      </DashboardShell>
    </ReportProvider>
  );
}
