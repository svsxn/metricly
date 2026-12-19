import type { Customer } from "@/types/customers";
import { PAGE_SIZE, isAtRisk } from "../data/catalog.ts";

export type Filters = {
  query: string;
  plan: Customer["plan"] | "all";
  status: Customer["status"] | "all" | "risk";
  sort: "newest" | "oldest";
};

export const defaultFilters: Filters = {
  query: "",
  plan: "all",
  status: "all",
  sort: "newest",
};

// Customer fixtures are ordered newest first. Filter before slicing so search
// covers the complete directory and reversing can't mutate the source rows.
export function matchingCustomers(
  accounts: readonly Customer[],
  filters: Filters,
) {
  const query = filters.query.trim().toLowerCase();
  const matches = accounts.filter((account) => {
    if (filters.plan !== "all" && account.plan !== filters.plan) return false;
    if (filters.status === "risk" && !isAtRisk(account)) return false;
    if (
      filters.status !== "risk" &&
      filters.status !== "all" &&
      account.status !== filters.status
    )
      return false;
    return (
      !query ||
      account.name.toLowerCase().includes(query) ||
      account.email.toLowerCase().includes(query)
    );
  });
  if (filters.sort === "oldest") matches.reverse();
  return matches;
}

export function directoryPage(
  accounts: readonly Customer[],
  filters: Filters,
  requestedPage: number,
) {
  const matches = matchingCustomers(accounts, filters);
  const total = matches.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(pageCount, Math.max(1, requestedPage));
  const offset = (page - 1) * PAGE_SIZE;
  const rows = matches.slice(offset, offset + PAGE_SIZE);
  return {
    rows,
    page,
    pageCount,
    total,
    start: total ? offset + 1 : 0,
    end: offset + rows.length,
  };
}
