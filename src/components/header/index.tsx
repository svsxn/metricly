import { CircleCheckIcon, RotateCwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useTransition } from "react";
import { Button } from "../ui/button";
import type { Customer } from "@/types/customers";
import DatePicker from "./date-picker";
import ExportMenu from "./export-menu";

type Props = {
  title: string;
  description: string;
  matches?: readonly Customer[];
};

export default function Header({ title, description, matches }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState<{ message: string } | null>(null);
  useEffect(() => {
    if (!notice || pending) return;
    const timeout = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(timeout);
  }, [notice, pending]);

  return (
    <header className="flex flex-col gap-4 @min-[45rem]/dashboard:flex-row @min-[45rem]/dashboard:items-center @min-[45rem]/dashboard:justify-between">
      <div>
        <h1 className="text-[27px] leading-tight font-semibold tracking-[-0.04em] sm:text-[32px]">
          {title}
        </h1>
        <p className="mt-1 text-pretty text-[13px] leading-5 text-muted-foreground sm:text-sm">
          {description}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <DatePicker />
        <Button
          aria-label="Refresh"
          aria-busy={pending}
          disabled={pending}
          variant="outline"
          className="size-10 rounded-lg bg-card! p-0 hover:bg-muted! sm:size-9"
          title="Refresh"
          onClick={() => {
            setNotice({ message: "Demo report refreshed" });
            startTransition(() => router.refresh());
          }}
        >
          <RotateCwIcon className={pending ? "motion-safe:animate-spin" : ""} />
        </Button>
        <ExportMenu
          matches={matches}
          onPrepared={(label) => setNotice({ message: `${label} CSV ready` })}
        />
      </div>
      <div role="status" className="pointer-events-none fixed inset-x-3 bottom-6 z-30 flex justify-center">
        {notice && (
          <div className="flex items-center gap-2.5 rounded-xl border bg-popover px-4 py-3 text-sm font-medium text-popover-foreground shadow-lg motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2">
            {pending ? (
              <RotateCwIcon className="size-4 text-accent-violet motion-safe:animate-spin" />
            ) : (
              <CircleCheckIcon className="size-4 text-accent-teal" />
            )}
            {pending ? "Refreshing report…" : notice.message}
          </div>
        )}
      </div>
    </header>
  );
}
