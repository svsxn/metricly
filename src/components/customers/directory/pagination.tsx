import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RefObject } from "react";

type Props = {
  page: number;
  count: number;
  onChange: (page: number) => void;
  resultsRef: RefObject<HTMLElement | null>;
};

const arrow =
  "size-9 shrink-0 rounded-md bg-transparent! hover:bg-muted! @min-[32rem]/directory:size-8";
const compact = "@min-[32rem]/directory:hidden";

export default function Pagination({ page, count, onChange, resultsRef }: Props) {
  function navigate(next: number) {
    if (next === page) return;
    onChange(next);
    // The result count stays mounted when the expanded row disappears.
    // Nearest also works inside the independently scrolling search dialog.
    const results = resultsRef.current;
    if (!results) return;
    const top = results.getBoundingClientRect().top;
    results.scrollIntoView({ block: "nearest", inline: "nearest" });
    // Keep keyboard focus on the pagination controls if both ends fit.
    if (results.getBoundingClientRect().top !== top || next === 1 || next === count) {
      results.focus({ preventScroll: true });
    }
  }

  // Keep the first, last and nearby pages available without rendering hundreds of buttons.
  const center = Math.max(2, Math.min(count - 1, page));
  const numbers = [
    ...new Set([1, center - 1, center, center + 1, count]),
  ].filter((n) => n <= count);
  return (
    <nav aria-label="Customer pages" className="flex items-center gap-1">
      <Button
        variant="outline"
        size="icon"
        className={`${arrow} ${compact}`}
        aria-label="First page"
        onClick={() => navigate(1)}
        disabled={page === 1}
      >
        <ChevronsLeftIcon />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className={arrow}
        aria-label="Previous page"
        onClick={() => navigate(page - 1)}
        disabled={page === 1}
      >
        <ChevronLeftIcon />
      </Button>
      <span
        className={`w-[4.75rem] text-center text-xs tabular-nums ${compact}`}
      >
        {page} / {count}
      </span>
      <div className="hidden items-center gap-1 @min-[32rem]/directory:flex">
        {numbers.map((n, i) => (
          <div className="flex items-center gap-1" key={n}>
            {i > 0 && n - numbers[i - 1] > 1 && (
              <span
                aria-hidden="true"
                className="w-6 text-center text-muted-foreground"
              >
                …
              </span>
            )}
            <Button
              variant="outline"
              size="icon"
              className="size-8 rounded-md border-transparent! bg-transparent! text-[13px] text-muted-foreground hover:bg-muted! aria-[current=page]:bg-accent! aria-[current=page]:text-accent-foreground"
              aria-label={`Page ${n}`}
              aria-current={page === n ? "page" : undefined}
              onClick={() => navigate(n)}
            >
              {n}
            </Button>
          </div>
        ))}
      </div>
      <Button
        variant="outline"
        size="icon"
        className={arrow}
        aria-label="Next page"
        onClick={() => navigate(page + 1)}
        disabled={page === count}
      >
        <ChevronRightIcon />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className={`${arrow} ${compact}`}
        aria-label="Last page"
        onClick={() => navigate(count)}
        disabled={page === count}
      >
        <ChevronsRightIcon />
      </Button>
    </nav>
  );
}
