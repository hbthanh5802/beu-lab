import * as React from "react"
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "relative grid w-full grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-lg border p-4 text-sm [&>svg]:mt-0.5 [&>svg]:size-4",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground [&>svg]:text-foreground",
        info: "border-blue-500/30 bg-blue-500/5 text-foreground [&>svg]:text-blue-600 dark:[&>svg]:text-blue-400",
        success: "border-emerald-500/30 bg-emerald-500/5 text-foreground [&>svg]:text-emerald-600 dark:[&>svg]:text-emerald-400",
        warning: "border-amber-500/30 bg-amber-500/5 text-foreground [&>svg]:text-amber-600 dark:[&>svg]:text-amber-400",
        destructive: "border-destructive/30 bg-destructive/5 text-foreground [&>svg]:text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

const variantIcons = {
  default: Info,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  destructive: CircleAlert,
}

type AlertProps = Omit<React.ComponentProps<"div">, "title"> & VariantProps<typeof alertVariants> & {
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  action?: React.ReactNode
  role?: "status" | "alert"
}

function Alert({ action, children, className, description, icon, role, title, variant = "default", ...props }: AlertProps) {
  const Icon = variantIcons[variant ?? "default"]
  const alertRole = role ?? (variant === "destructive" ? "alert" : "status")

  return (
    <div
      {...props}
      role={alertRole}
      aria-live={alertRole === "alert" ? "assertive" : "polite"}
      data-slot="alert"
      data-variant={variant}
      className={cn(alertVariants({ variant }), className)}
    >
      <span aria-hidden="true" className="flex size-4 items-center justify-center [&>svg]:size-4">{icon ?? <Icon />}</span>
      <div className="min-w-0 space-y-1">
        {title && <div className="font-medium leading-none tracking-tight">{title}</div>}
        {description && <div className="text-sm leading-relaxed text-muted-foreground">{description}</div>}
        {children}
        {action && <div className="pt-2">{action}</div>}
      </div>
    </div>
  )
}

export { Alert, type AlertProps }
