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
        "flex min-w-0 flex-col gap-3 bg-card border rounded-sm p-4 sm:p-5 2xl:px-6",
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
  return <h2 className={className}>{children}</h2>;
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

export function CardActionLabel({
  children,
  revealArrow = false,
}: {
  children: ReactNode;
  revealArrow?: boolean;
}) {
  return (
    <span className="group flex w-fit items-center gap-2 text-xs text-primary dark:text-accent-violet">
      {children}
      <ArrowRightIcon
        size={16}
        aria-hidden="true"
        className={
          revealArrow
            ? "w-0 -translate-x-2 scale-0 opacity-0 transition-all duration-300 ease-in-out group-hover:w-4 group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100"
            : "transition-transform group-hover:translate-x-1"
        }
      />
    </span>
  );
}
