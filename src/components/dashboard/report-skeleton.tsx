import { Card } from "@/components/card";
import { PAGE_SIZE } from "@/data/catalog";

export default function ReportSkeleton({ directory = false }: { directory?: boolean }) {
  return (
    <div role="status">
      <span className="sr-only">
        {directory ? "Loading customers…" : "Loading overview…"}
      </span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="flex flex-col gap-4 @min-[45rem]/dashboard:flex-row @min-[45rem]/dashboard:items-center @min-[45rem]/dashboard:justify-between">
          <div className="space-y-3">
            <div className="h-8 w-40 rounded-md bg-muted" />
            <div className="h-4 w-full max-w-80 rounded bg-muted" />
          </div>
          <div className="h-10 w-full max-w-80 rounded-lg bg-muted" />
        </div>
        <div className="mt-4 grid gap-2.5 min-[320px]:grid-cols-2 sm:mt-6 sm:gap-4 @min-[56rem]/dashboard:grid-cols-4 2xl:gap-5">
          {[0, 1, 2, 3].map((id) => (
            <Card key={id} className="h-28 justify-between gap-2 p-3 sm:h-36 sm:p-4">
              <div className="h-4 w-2/3 rounded bg-muted" />
              <div className="h-7 w-1/2 rounded bg-muted" />
              <div className="h-4 w-14 rounded bg-muted" />
            </Card>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 @min-[46rem]/dashboard:grid-cols-2 2xl:mt-5 2xl:gap-5">
          {directory ? (
            <Card className="col-span-full">
              <div className="h-6 w-40 rounded bg-muted" />
              <div className="h-10 rounded-lg bg-muted" />
              {Array.from({ length: PAGE_SIZE }, (_, i) => (
                <div key={i} className="flex h-11 items-center gap-3">
                  <div className="size-8 rounded-full bg-muted" />
                  <div className="h-4 w-1/3 rounded bg-muted" />
                  <div className="ml-auto h-4 w-14 rounded bg-muted" />
                </div>
              ))}
            </Card>
          ) : (
            [0, 1].map((id) => (
              <Card key={id}>
                <div className="h-8 w-2/5 rounded bg-muted" />
                <div className="plot-placeholder h-48 sm:h-56 2xl:h-60" />
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
