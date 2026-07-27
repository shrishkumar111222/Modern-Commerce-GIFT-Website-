"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;
const SheetTitle = DialogPrimitive.Title;
const SheetDescription = DialogPrimitive.Description;

function SheetContent({
  side = "left",
  className,
  children,
  title,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
  side?: "left" | "right" | "bottom";
  title: string;
}) {
  const sideClasses = {
    left: "inset-y-0 left-0 h-full w-full max-w-sm border-r data-[state=closed]:animate-[slide-out-left_200ms_ease-in] data-[state=open]:animate-[slide-in-left_250ms_ease-out]",
    right:
      "inset-y-0 right-0 h-full w-full max-w-sm border-l data-[state=closed]:animate-[slide-out-right_200ms_ease-in] data-[state=open]:animate-[slide-in-right_250ms_ease-out]",
    bottom:
      "inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl border-t data-[state=open]:animate-[slide-in-up_250ms_ease-out]",
  } as const;

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-[fade-in_200ms_ease-out]" />
      <DialogPrimitive.Content
        className={cn(
          "shadow-lifted fixed z-50 flex flex-col bg-white focus:outline-none",
          sideClasses[side],
          className,
        )}
        {...props}
      >
        <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
        {children}
        <DialogPrimitive.Close
          className="text-ink-subtle hover:bg-surface-muted hover:text-ink absolute top-4 right-4 rounded-full p-2 transition-colors"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export { Sheet, SheetTrigger, SheetContent, SheetClose, SheetTitle, SheetDescription };
