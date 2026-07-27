import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-primary-600 focus-visible:outline-offset-2 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-primary-600 text-white shadow-soft hover:bg-primary-700",
        secondary: "bg-secondary-700 text-white shadow-soft hover:bg-secondary-800",
        outline:
          "border border-border bg-white text-ink hover:border-primary-600 hover:text-primary-700",
        ghost: "text-ink hover:bg-surface-muted",
        whatsapp: "bg-green-700 text-white shadow-soft hover:bg-green-800",
        link: "text-primary-700 underline-offset-4 hover:underline p-0",
        destructive: "bg-red-700 text-white hover:bg-red-800",
      },
      size: {
        sm: "h-9 px-4 text-xs min-h-9",
        md: "h-11 px-6 min-h-11",
        lg: "h-12 px-8 text-base min-h-12",
        icon: "h-11 w-11 min-h-11 min-w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
