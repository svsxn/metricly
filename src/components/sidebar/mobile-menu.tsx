"use client";

import { useEffect, useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";
import Workspace from "./workspace";
import Nav from "./nav";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button
          size="icon"
          variant="ghost"
          aria-label="Open navigation"
          className="size-11"
        >
          <MenuIcon className="size-6" />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60 motion-safe:data-open:animate-in motion-safe:data-open:fade-in motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 flex flex-col gap-5 w-72 max-w-[90vw] overflow-y-auto overscroll-contain border-r bg-sidebar px-4 pb-6 shadow-xl motion-safe:data-open:animate-in motion-safe:data-open:slide-in-from-left motion-safe:data-open:duration-200 motion-safe:data-closed:animate-out motion-safe:data-closed:slide-out-to-left motion-safe:data-closed:duration-150"
        >
          <div className="flex items-center justify-between py-2">
            <Dialog.Title className="text-lg font-medium">
              Navigation
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Close navigation"
                className="size-11"
              >
                <XIcon className="size-5" />
              </Button>
            </Dialog.Close>
          </div>
          <Nav onNavigate={() => setOpen(false)} />
          <Workspace />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
