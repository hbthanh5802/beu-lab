import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { cn } from "cn"

type PopoverProps = Omit<React.ComponentProps<typeof PopoverPrimitive.Root>, "children"> &
  Pick<React.ComponentProps<typeof PopoverPrimitive.Content>, "side" | "align" | "sideOffset"> & {
    trigger: React.ReactElement
    title?: React.ReactNode
    description?: React.ReactNode
    children?: React.ReactNode
    className?: string
  }

function Popover({ trigger, title, description, children, className, align = "center", side = "bottom", sideOffset = 4, ...props }: PopoverProps) {
  return (
    <PopoverPrimitive.Root data-slot="popover" {...props}>
      <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          data-slot="popover-content"
          align={align}
          side={side}
          sideOffset={sideOffset}
          className={cn("z-50 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", className)}
        >
          {(title || description) && (
            <div className="mb-4 grid gap-1.5">
              {title && <PopoverPrimitive.Title className="text-sm font-semibold leading-none">{title}</PopoverPrimitive.Title>}
              {description && <PopoverPrimitive.Description className="text-sm leading-relaxed text-muted-foreground">{description}</PopoverPrimitive.Description>}
            </div>
          )}
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

function PopoverClose(props: React.ComponentProps<typeof PopoverPrimitive.Close>) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

export { Popover, PopoverClose }
export type { PopoverProps }
