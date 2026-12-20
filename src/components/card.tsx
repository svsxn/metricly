import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-(--card-padding) text-card-foreground shadow-[0_2px_5px_#10162a04] [--card-padding:1rem] sm:[--card-padding:1.25rem] 2xl:[--card-padding:1.5rem] dark:shadow-[inset_0_1px_#ffffff03]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: CardProps) {
  return (
    <h2
      className={cn(
        "text-base font-semibold leading-6 tracking-[-0.025em] 2xl:text-[17px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function CardAction({ children, className }: CardProps) {
  return <div className={cn("max-w-full", className)}>{children}</div>;
}

export function CardContent({ children, className }: CardProps) {
  return <div className={cn("min-w-0", className)}>{children}</div>;
}

export function CardFooter({ children, className }: CardProps) {
  return <div className={cn("flex items-center", className)}>{children}</div>;
}

export function CardActionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="group flex w-fit items-center gap-1.5 text-[13px] font-medium text-primary dark:text-accent-foreground">
      {children}
      <ArrowRightIcon
        size={15}
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-0.5"
      />
    </span>
  );
}
