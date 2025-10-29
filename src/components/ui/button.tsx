import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-background transition-elegant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-gradient-primary text-primary-foreground hover:shadow-glow hover:scale-105 shadow-elegant border border-primary/20",
        destructive:
          "bg-gradient-to-r from-destructive to-destructive/80 text-destructive-foreground hover:shadow-large hover:scale-105 shadow-elegant border border-destructive/20",
        outline:
          "border-2 border-primary/30 bg-card/80 backdrop-blur-sm hover:bg-gradient-hanoi hover:text-primary-foreground hover:border-primary/50 shadow-soft",
        secondary:
          "bg-gradient-secondary text-secondary-foreground hover:shadow-medium hover:scale-105 shadow-soft border border-secondary/30",
        ghost: "hover:bg-accent/50 hover:text-accent-foreground hover:shadow-soft backdrop-blur-sm",
        link: "text-primary underline-offset-4 hover:underline hover:text-primary-light",
        hanoi: "bg-gradient-hanoi text-primary-foreground hover:shadow-glow hover:scale-105 shadow-elegant border border-primary/30",
        premium: "bg-gradient-sunset text-card hover:shadow-glow hover:scale-105 shadow-large border border-primary-glow/40"
      },
      size: {
        default: "h-11 px-6 py-3",
        sm: "h-9 rounded-lg px-4 text-xs",
        lg: "h-13 rounded-xl px-10 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
