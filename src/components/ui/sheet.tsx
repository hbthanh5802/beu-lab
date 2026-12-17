import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { X } from "lucide-react"
import { cn } from "cn"

type SheetSide = "top" | "right" | "bottom" | "left"

type SheetProps = Omit<React.ComponentProps<typeof DialogPrimitive.Root>, "children"> & {
  trigger?: React.ReactElement
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  actions?: React.ReactNode
  side?: SheetSide
  closable?: boolean
  className?: string
}

const sideClasses: Record<SheetSide, string> = {
  top: "inset-x-0 top-0 max-h-[85svh] rounded-b-xl border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
  right: "inset-y-0 right-0 h-full w-[min(24rem,calc(100%-2rem))] rounded-l-xl border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
  bottom: "inset-x-0 bottom-0 max-h-[85svh] rounded-t-xl border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
  left: "inset-y-0 left-0 h-full w-[min(24rem,calc(100%-2rem))] rounded-r-xl border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
}

function Sheet({ trigger, title, description, children, actions, side = "right", closable = true, className, ...props }: SheetProps) {
  return (
    <DialogPrimitive.Root data-slot="sheet" {...props}>
      {trigger && <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          data-slot="sheet-content"
          className={cn("fixed z-50 flex flex-col gap-4 overflow-hidden border-border bg-background p-6 text-foreground shadow-lg outline-none duration-300 data-[state=closed]:animate-out data-[state=open]:animate-in", sideClasses[side], className)}
        >
          <div className="flex flex-col gap-2 pr-8 text-left">
            <DialogPrimitive.Title className="text-lg font-semibold leading-none tracking-tight">{title}</DialogPrimitive.Title>
            {description && <DialogPrimitive.Description className="text-sm leading-relaxed text-muted-foreground">{description}</DialogPrimitive.Description>}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
          {actions && <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">{actions}</div>}
          {closable && (
            <DialogPrimitive.Close data-slot="sheet-close" aria-label="Đóng panel" className="absolute right-4 top-4 grid size-9 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none">
              <X className="size-4" aria-hidden="true" />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function SheetClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="sheet-close" {...props} />
}

export { Sheet, SheetClose }
export type { SheetProps, SheetSide }
