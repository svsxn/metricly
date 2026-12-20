"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  name: string;
  href: string;
  children: ReactNode;
  onNavigate?: () => void;
};

export default function NavLink({ name, href, children, onNavigate }: Props) {
  const pathname = usePathname();

  const isActive =
    href === "/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground ring-1 ring-inset ring-accent-violet/20"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {children}
      {name}
      {isActive && (
        <span className="ml-auto size-1.5 rounded-full bg-accent-violet" />
      )}
    </Link>
  );
}
