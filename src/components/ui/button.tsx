import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Visual language comes from BoardUI (src/components/base/buttons/button.tsx):
// gradient primary, bordered secondary, soft accent ghost, 10px radius and a
// press motion. The shadcn API (variant / size / asChild) is unchanged so every
// existing call site picks up the new look.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2lg text-body-medium font-sans select-none cursor-pointer button-press-motion transition-colors disabled:pointer-events-none disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-border-focus-ring",
  {
    variants: {
      variant: {
        default:
          "bg-button-primary text-text-white shadow-xs disabled:text-button-primary-disabled-foreground disabled:shadow-none",
        destructive:
          "bg-button-danger text-text-white shadow-xs disabled:text-foreground-disabled-danger disabled:shadow-none",
        outline:
          "bg-background-primary-default text-text-primary border border-border-button-default shadow-xs hover:bg-background-primary-hover hover:border-border-button-hover active:bg-background-primary-active active:border-border-button-active disabled:bg-background-primary-disabled disabled:text-text-tertiary disabled:shadow-none",
        secondary:
          "bg-background-primary-default text-text-primary border border-border-button-default shadow-xs hover:bg-background-primary-hover hover:border-border-button-hover active:bg-background-primary-active active:border-border-button-active disabled:bg-background-primary-disabled disabled:text-text-tertiary disabled:shadow-none",
        ghost:
          "bg-transparent text-text-secondary hover:bg-background-primary-hover hover:text-text-primary active:bg-background-primary-active disabled:text-text-disabled",
        // BoardUI's tinted ghost: accent text on a soft accent wash.
        soft:
          "bg-button-ghost-background text-button-ghost-foreground hover:bg-button-ghost-hover active:bg-button-ghost-active disabled:bg-button-ghost-disabled disabled:text-button-ghost-disabled-foreground",
        link: "text-accent-600 underline-offset-4 hover:underline",
        // Arcade press used across the game modules in src/games/. The button
        // physically depresses (offset + shrinking hard shadow) rather than
        // changing colour, which reads as tactile at game speeds.
        pixel:
          "bg-primary text-primary-foreground border-2 border-pixel-ink shadow-pixel-sm hover:translate-x-px hover:translate-y-px hover:shadow-pixel-xs active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-lg gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-11 rounded-xl px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export { ShimmerButton } from "./shimmer-button"
