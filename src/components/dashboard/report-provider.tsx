"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createReport, type Report } from "@/data/overview";
import { DEFAULT_PERIOD, type Period } from "@/data/periods";

const ReportContext = createContext<{
  report: Report;
  setRange: (range: Period) => void;
} | null>(null);

export function ReportProvider({ children }: { children: ReactNode }) {
  const [range, setRange] = useState(DEFAULT_PERIOD);
  const value = useMemo(
    () => ({ report: createReport(range), setRange }),
    [range],
  );
  return (
    <ReportContext.Provider value={value}>{children}</ReportContext.Provider>
  );
}

export function useReport() {
  const value = useContext(ReportContext);
  if (!value) throw new Error("Missing dashboard report provider");
  return value;
}
