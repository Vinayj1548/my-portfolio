import * as React from "react"
import { cn } from "@/lib/utils"

interface ErrorProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children?: React.ReactNode
}

const FormError = React.forwardRef<HTMLParagraphElement, ErrorProps>(
  ({ className, children, ...props }, ref) => (
    <p
      className={cn("text-sm font-medium text-destructive", className)}
      ref={ref}
      {...props}
    >
      {children}
    </p>
  )
)
FormError.displayName = "FormError"

export { FormError }
