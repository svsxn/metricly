import { DatabaseIcon } from "lucide-react";
import { REPORT_END } from "@/data/catalog";
import { formatDate } from "@/lib/format";

export default function Workspace() {
  return (
    <div className="relative mt-auto shrink-0 overflow-hidden rounded-xl border border-accent-violet/20 bg-linear-to-br from-accent-violet/5 to-accent-violet/15 px-3 pt-4 pb-16 xl:px-4 [@media(max-height:850px)]:pb-12 [@media(max-height:750px)]:py-3">
      <div className="flex items-center gap-2 text-sm font-medium">
        <DatabaseIcon className="size-4 text-accent-violet" /> Demo workspace
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">
        Sample data through
        <br />
        {formatDate(REPORT_END)}
      </p>
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 w-full text-accent-violet [@media(max-height:850px)]:h-14 [@media(max-height:750px)]:hidden"
        viewBox="0 0 200 80"
        fill="none"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            d={`M-8 ${36 + i * 3} C45 ${93 - i * 4}, 68 ${4 + i * 6}, 117 ${46 + i * 1.6} S184 ${19 + i * 4}, 210 ${12 + i * 2.6}`}
            stroke="currentColor"
            strokeWidth="0.9"
            opacity={0.8 - i * 0.035}
          />
        ))}
      </svg>
    </div>
  );
}
