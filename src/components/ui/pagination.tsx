import type * as React from "react"
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

type PaginationProps = Omit<React.ComponentProps<"nav">, "onChange"> & {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  siblingCount?: number
}

function getPageItems(page: number, totalPages: number, siblingCount: number) {
  const pageCount = siblingCount * 2 + 5
  if (totalPages <= pageCount) return Array.from({ length: totalPages }, (_, index) => index + 1)

  const firstSibling = Math.max(page - siblingCount, 1)
  const lastSibling = Math.min(page + siblingCount, totalPages)
  const showLeftEllipsis = firstSibling > 2
  const showRightEllipsis = lastSibling < totalPages - 1

  if (!showLeftEllipsis && showRightEllipsis) {
    const visibleCount = siblingCount * 2 + 3
    return [...Array.from({ length: visibleCount }, (_, index) => index + 1), "right-ellipsis", totalPages] as const
  }
  if (showLeftEllipsis && !showRightEllipsis) {
    const visibleCount = siblingCount * 2 + 3
    return [1, "left-ellipsis", ...Array.from({ length: visibleCount }, (_, index) => totalPages - visibleCount + index + 1)] as const
  }
  return [1, "left-ellipsis", ...Array.from({ length: lastSibling - firstSibling + 1 }, (_, index) => firstSibling + index), "right-ellipsis", totalPages] as const
}

function Pagination({
  className,
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  "aria-label": ariaLabel = "Phân trang",
  ...props
}: PaginationProps) {
  const pageTotal = Number.isFinite(totalPages) ? Math.max(0, Math.floor(totalPages)) : 0
  if (pageTotal === 0) return null

  const currentPage = Number.isFinite(page) ? Math.min(pageTotal, Math.max(1, Math.floor(page))) : 1
  const siblings = Number.isFinite(siblingCount) ? Math.max(0, Math.floor(siblingCount)) : 1
  const pageItems = getPageItems(currentPage, pageTotal, siblings)

  return (
    <nav {...props} aria-label={ariaLabel} data-slot="pagination" className={cn("flex items-center justify-center", className)}>
      <ul className="flex items-center gap-1">
        <li>
          <Button type="button" variant="ghost" size="icon" aria-label="Trang trước" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
            <ChevronLeft aria-hidden="true" />
          </Button>
        </li>
        {pageItems.map((item) => (
          <li key={item}>
            {typeof item === "number" ? (
              <Button
                type="button"
                variant={item === currentPage ? "outline" : "ghost"}
                size="icon"
                aria-label={`Trang ${item}`}
                aria-current={item === currentPage ? "page" : undefined}
                onClick={() => onPageChange(item)}
                className={item !== currentPage && item !== 1 && item !== pageTotal ? "max-[380px]:hidden" : undefined}
              >
                {item}
              </Button>
            ) : (
              <span className="grid size-9 place-items-center text-muted-foreground" aria-hidden="true">
                <Ellipsis className="size-4" aria-hidden="true" />
              </span>
            )}
          </li>
        ))}
        <li>
          <Button type="button" variant="ghost" size="icon" aria-label="Trang sau" disabled={currentPage === pageTotal} onClick={() => onPageChange(currentPage + 1)}>
            <ChevronRight aria-hidden="true" />
          </Button>
        </li>
      </ul>
    </nav>
  )
}

export { Pagination, type PaginationProps }
