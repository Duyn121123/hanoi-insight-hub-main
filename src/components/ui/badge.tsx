import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-bold transition-elegant focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 shadow-soft backdrop-blur-sm",
  {
    variants: {
      variant: {
        default:
          "border-primary/30 bg-gradient-primary text-primary-foreground hover:shadow-glow hover:scale-105",
        secondary:
          "border-secondary/40 bg-gradient-secondary text-secondary-foreground hover:shadow-medium hover:scale-105",
        destructive:
          "border-destructive/30 bg-gradient-to-r from-destructive to-destructive/80 text-destructive-foreground hover:shadow-medium hover:scale-105",
        outline: "text-foreground border-border/50 bg-card/80 hover:bg-accent/50 hover:border-primary/30",
        success: "border-success/30 bg-gradient-to-r from-success to-success/80 text-success-foreground hover:shadow-medium hover:scale-105",
        warning: "border-warning/30 bg-gradient-to-r from-warning to-warning/80 text-warning-foreground hover:shadow-medium hover:scale-105",
        hanoi: "border-primary/40 bg-gradient-hanoi text-primary-foreground hover:shadow-glow hover:scale-105 animate-glow"
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
