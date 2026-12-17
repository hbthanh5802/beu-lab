import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { cn } from "cn"

type DropdownMenuAction = {
  type?: "item"
  label: React.ReactNode
  onSelect?: () => void
  icon?: React.ReactNode
  shortcut?: React.ReactNode
  disabled?: boolean
  variant?: "default" | "destructive"
}

type DropdownMenuSeparator = {
  type: "separator"
}

type DropdownMenuItem = DropdownMenuAction | DropdownMenuSeparator

type DropdownMenuProps = Pick<
  React.ComponentProps<typeof DropdownMenuPrimitive.Root>,
  "open" | "defaultOpen" | "onOpenChange"
> & Pick<
  React.ComponentProps<typeof DropdownMenuPrimitive.Content>,
  "align" | "side" | "sideOffset"
> & {
  trigger: React.ReactElement
  items: DropdownMenuItem[]
}

function DropdownMenu({
  align = "end",
  defaultOpen,
  items,
  onOpenChange,
  open,
  side = "bottom",
  sideOffset = 4,
  trigger,
}: DropdownMenuProps) {
  return (
    <DropdownMenuPrimitive.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <DropdownMenuPrimitive.Trigger asChild>{trigger}</DropdownMenuPrimitive.Trigger>
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          align={align}
          side={side}
          sideOffset={sideOffset}
          className="z-50 min-w-40 overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md"
        >
          {items.map((item, index) => item.type === "separator" ? (
            <DropdownMenuPrimitive.Separator
              key={`separator-${index}`}
              className="-mx-1 my-1 h-px bg-border"
            />
          ) : (
            <DropdownMenuPrimitive.Item
              key={`item-${index}`}
              disabled={item.disabled}
              data-variant={item.variant ?? "default"}
              onSelect={item.onSelect}
              className={cn(
                "relative flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-sm outline-none select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
                "data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive"
              )}
            >
              {item.icon && <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4">{item.icon}</span>}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.shortcut && <span className="ml-auto pl-4 text-xs tracking-widest text-muted-foreground">{item.shortcut}</span>}
            </DropdownMenuPrimitive.Item>
          ))}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  )
}

export { DropdownMenu, type DropdownMenuItem, type DropdownMenuProps }
