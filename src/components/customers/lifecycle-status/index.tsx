import type { Customer } from "@/types/customers";
import Breakdown from "../breakdown";

export default function LifecycleStatus({
  counts,
}: {
  counts: Record<Customer["status"], number>;
}) {
  return (
    <Breakdown
      title="Lifecycle status"
      counts={counts}
      colors={{
        Active: "bg-accent-teal",
        Trial: "bg-accent-amber",
        Canceled: "bg-accent-rose",
      }}
    />
  );
}
