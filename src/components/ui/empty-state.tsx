import * as React from "react"
import { cn } from "cn"

type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  action?: React.ReactNode
}

function EmptyState({ action, className, description, icon, title, ...props }: EmptyStateProps) {
  return (
    <div
      {...props}
      data-slot="empty-state"
      className={cn("flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center", className)}
    >
      {icon && <div aria-hidden="true" className="mb-4 grid size-12 place-items-center text-muted-foreground [&>svg]:size-8">{icon}</div>}
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export { EmptyState, type EmptyStateProps }
