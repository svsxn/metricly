import { PLAN_COUNTS } from "@/data/customers";
import Breakdown from "../breakdown";

export default function PlanDistribution() {
  return (
    <Breakdown
      title="Plan Distribution"
      counts={PLAN_COUNTS}
      colors={{
        Basic: "bg-slate-400",
        Pro: "bg-accent-blue",
        Business: "bg-accent-violet",
      }}
    />
  );
}
