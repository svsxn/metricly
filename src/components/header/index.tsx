import { RotateCwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useTransition } from "react";
import { Button } from "../ui/button";
import type { Filters } from "@/lib/directory";
import DatePicker from "./date-picker";
import ExportMenu from "./export-menu";
import QuickActions from "./quick-actions";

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
        className="size-10 rounded-sm p-0 transition-colors sm:h-9 sm:w-auto sm:px-3"
        onClick={() => {
          setNotice(true);
          startTransition(() => router.refresh());
        }}
      >
        <RotateCwIcon className={pending ? "animate-spin" : ""} />{" "}
        <span className="hidden sm:inline">Refresh</span>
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
    <header className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:pt-8">
      <div>
        <div className="flex items-center justify-between gap-1">
          <h1 className="text-[28px] font-semibold leading-tight min-[360px]:text-3xl sm:text-4xl">
            {title}
          </h1>
          <div className="lg:absolute lg:right-0 lg:top-0">
            <QuickActions />
          </div>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <DatePicker />
        <Refresh />
        <ExportMenu filters={filters} />
      </div>
    </header>
  );
}
