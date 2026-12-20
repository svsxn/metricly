import type { Customer } from "@/types/customers";
import Breakdown from "../breakdown";

export default function PlanDistribution({
  counts,
}: {
  counts: Record<Customer["plan"], number>;
}) {
  return (
    <Breakdown
      title="Plan distribution"
      counts={counts}
      colors={{
        Basic: "bg-slate-400",
        Pro: "bg-accent-blue",
        Business: "bg-accent-violet",
      }}
    />
  );
}
