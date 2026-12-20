import type { ReactNode } from "react";
import { Dialog } from "radix-ui";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  trigger: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
};

export default function ReportDialog({
  trigger,
  title,
  description,
  children,
}: Props) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs motion-safe:data-open:animate-in motion-safe:data-open:fade-in motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out" />
        <Dialog.Content
          onOpenAutoFocus={(event) => {
            if (!(event.target instanceof HTMLElement)) return;
            const input = event.target.querySelector("input");
            if (input && window.matchMedia("(pointer: fine)").matches) {
              event.preventDefault();
              input.focus();
            }
          }}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border bg-card shadow-2xl motion-safe:data-open:animate-in motion-safe:data-open:fade-in motion-safe:data-open:zoom-in-98 motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out motion-safe:data-closed:duration-100"
        >
          <div className="flex items-start justify-between gap-2 border-b px-4 py-4 sm:px-6">
            <div>
              <Dialog.Title className="text-lg font-semibold">
                {title}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-[13px] text-muted-foreground">
                {description}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button
                aria-label="Close dialog"
                variant="ghost"
                size="icon"
                className="size-9"
              >
                <XIcon />
              </Button>
            </Dialog.Close>
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
