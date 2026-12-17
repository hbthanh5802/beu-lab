import * as React from "react"
import { ChevronRight } from "lucide-react"
import { Link, type To } from "react-router"
import { cn } from "cn"

type BreadcrumbItemBase = {
  label: React.ReactNode
  icon?: React.ReactNode
  current?: boolean
  disabled?: boolean
  className?: string
}

type BreadcrumbItem = BreadcrumbItemBase & (
  | { to: To; href?: never; target?: never; rel?: never }
  | { href: string; to?: never; target?: React.HTMLAttributeAnchorTarget; rel?: string }
  | { to?: never; href?: never; target?: never; rel?: never }
)

type BreadcrumbProps = {
  items: BreadcrumbItem[]
  separator?: React.ReactNode
  className?: string
  ariaLabel?: string
}

function Breadcrumb({ items, separator = <ChevronRight className="size-4" />, className, ariaLabel = "Breadcrumb" }: BreadcrumbProps) {
  const currentIndex = items.findIndex((item) => item.current)
  const pageIndex = currentIndex === -1 ? items.length - 1 : currentIndex

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ol className="flex min-w-0 flex-wrap items-center gap-1 text-sm">
        {items.map((item, index) => {
          const isCurrent = index === pageIndex
          const content = <>{item.icon && <span aria-hidden="true" className="inline-flex shrink-0">{item.icon}</span>}<span className="truncate">{item.label}</span></>
          const itemClassName = cn(
            "inline-flex min-h-9 min-w-0 items-center gap-2 rounded-md px-2 transition-colors",
            isCurrent ? "font-medium text-foreground" : item.disabled ? "cursor-not-allowed text-muted-foreground/60" : "cursor-pointer text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            item.className
          )

          return (
            <li key={index} className="flex min-w-0 items-center gap-1">
              {isCurrent || item.disabled || (!item.to && !item.href) ? (
                <span className={itemClassName} aria-current={isCurrent ? "page" : undefined} aria-disabled={item.disabled || undefined}>{content}</span>
              ) : item.to ? (
                <Link to={item.to} className={itemClassName}>{content}</Link>
              ) : (
                <a href={item.href} target={item.target} rel={item.rel ?? (item.target === "_blank" ? "noopener noreferrer" : undefined)} className={itemClassName}>{content}</a>
              )}
              {index < items.length - 1 && <span aria-hidden="true" className="flex shrink-0 items-center text-muted-foreground/60">{separator}</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { Breadcrumb }
export type { BreadcrumbProps, BreadcrumbItem }
