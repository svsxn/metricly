"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { PanelLeftIcon } from "lucide-react";
import QuickActions from "@/components/header/quick-actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MobileMenu from "./mobile-menu";
import Nav from "./nav";
import Workspace from "./workspace";

function Brand() {
  return (
    <Link
      href="/dashboard"
      className="flex w-fit items-center gap-2 rounded-sm"
    >
      <Image
        src="/logo.svg"
        alt=""
        width={58}
        height={64}
        className="h-auto w-5 lg:w-7"
        preload
      />
      <span className="text-lg min-[360px]:text-xl font-semibold tracking-[-0.045em] lg:text-[23px]">
        Metricly
      </span>
    </Link>
  );
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="flex min-h-svh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-card focus:p-3"
      >
        Skip to content
      </a>
      <aside
        id="sidebar"
        className={cn(
          "sticky top-0 hidden h-dvh w-[13.5rem] shrink-0 flex-col gap-7 overflow-y-auto [@media(max-height:850px)]:gap-4 border-r bg-sidebar px-3 pb-4 xl:w-[14.75rem] xl:px-4 2xl:w-64",
          !collapsed && "lg:flex",
        )}
      >
        <div className="flex min-h-17 items-center px-3">
          <Brand />
        </div>
        <Nav />
        <Workspace />
      </aside>
      <div className="min-w-0 flex-1">
        <div className="border-b bg-sidebar">
          <div className="mx-auto flex h-15 max-w-[108rem] items-center gap-1 px-3 min-[360px]:gap-2 min-[360px]:px-4 sm:px-6 lg:h-17 lg:gap-4 xl:px-8">
            <div className="-ml-2 lg:hidden">
              <MobileMenu />
            </div>
            <div className={cn(!collapsed && "lg:hidden")}>
              <Brand />
            </div>
            <Button
              size="icon"
              variant="ghost"
              aria-controls="sidebar"
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Show sidebar" : "Hide sidebar"}
              title={collapsed ? "Show sidebar" : "Hide sidebar"}
              onClick={() => setCollapsed(!collapsed)}
              className="hidden text-muted-foreground aria-expanded:bg-transparent aria-expanded:text-muted-foreground hover:bg-muted! lg:flex"
            >
              <PanelLeftIcon className="size-[18px]" />
            </Button>
            <span className="hidden h-5 w-px bg-border lg:block" />
            <QuickActions />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
