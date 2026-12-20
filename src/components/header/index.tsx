import { RotateCwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useTransition } from "react";
import { Button } from "../ui/button";
import type { Filters } from "@/lib/directory";
import DatePicker from "./date-picker";
import ExportMenu from "./export-menu";

type Props = {
  title: string;
  description: string;
  filters?: Filters;
};

function Refresh() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    if (!notice || pending) return;
    const timeout = window.setTimeout(() => setNotice(false), 2400);
    return () => window.clearTimeout(timeout);
  }, [notice, pending]);
  return (
    <>
      <Button
        aria-label="Refresh"
        disabled={pending}
        variant="outline"
        className="size-10 rounded-lg bg-card! p-0 hover:bg-muted! sm:size-9"
        title="Refresh"
        onClick={() => {
          setNotice(true);
          startTransition(() => router.refresh());
        }}
      >
        <RotateCwIcon className={pending ? "animate-spin" : ""} />
      </Button>
      <span
        aria-live="polite"
        className={
          notice
            ? "fixed bottom-6 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg border bg-popover px-4 py-2 text-sm shadow-lg"
            : "sr-only"
        }
      >
        {notice && (pending ? "Refreshing…" : "Demo report refreshed")}
      </span>
    </>
  );
}

export default function Header({ title, description, filters }: Props) {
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
        <Refresh />
        <ExportMenu filters={filters} />
      </div>
    </header>
  );
}
