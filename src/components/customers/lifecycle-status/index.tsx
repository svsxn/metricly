import { STATUS_COUNTS } from "@/data/customers";
import Breakdown from "../breakdown";

export default function LifecycleStatus() {
  return (
    <Breakdown
      title="Lifecycle Status"
      counts={STATUS_COUNTS}
      colors={{
        Active: "bg-accent-teal",
        Trial: "bg-accent-amber",
        Canceled: "bg-accent-rose",
      }}
    />
  );
}
