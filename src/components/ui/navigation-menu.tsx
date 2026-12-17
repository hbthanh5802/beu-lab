import * as React from "react"
import { ChevronDown } from "lucide-react"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"
import { NavLink, type To } from "react-router"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

type NavigationMenuLinkItem = {
  label: React.ReactNode
  to: To
  description?: React.ReactNode
}

type NavigationMenuItem =
  | {
      label: React.ReactNode
      to: To
    }
  | {
      value: string
      label: React.ReactNode
      items: NavigationMenuLinkItem[]
    }

type NavigationMenuProps = Pick<React.ComponentProps<typeof NavigationMenuPrimitive.Root>, "value" | "defaultValue" | "onValueChange" | "orientation" | "activationMode" | "dir"> & {
  items: NavigationMenuItem[]
  className?: string
  ariaLabel?: string
}

function NavigationMenu({ items, className, ariaLabel = "Điều hướng chính", orientation = "horizontal", ...props }: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      aria-label={ariaLabel}
      orientation={orientation}
      className={cn("relative z-10 inline-flex w-fit flex-col", orientation === "vertical" && "flex-row items-start", className)}
      {...props}
    >
      <NavigationMenuPrimitive.List className={cn("flex gap-1", orientation === "vertical" && "flex-col items-stretch")}>
        {items.map((item, index) => "items" in item ? (
          <NavigationMenuPrimitive.Item key={item.value} value={item.value}>
            <NavigationMenuPrimitive.Trigger asChild>
              <Button type="button" variant="ghost" className="group/nav-trigger gap-1">
                {item.label}
                <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]/nav-trigger:rotate-180" aria-hidden="true" />
              </Button>
            </NavigationMenuPrimitive.Trigger>
            <NavigationMenuPrimitive.Content className="w-[min(36rem,calc(100vw-2rem))] p-2">
              <ul className="grid gap-1 sm:grid-cols-2">
                {item.items.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <NavigationMenuPrimitive.Link asChild>
                      <NavLink to={link.to} className={({ isActive }) => cn("block rounded-lg p-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isActive && "bg-muted")}>
                        <span className="block text-sm font-medium">{link.label}</span>
                        {link.description && <span className="mt-1 block text-xs leading-5 text-muted-foreground">{link.description}</span>}
                      </NavLink>
                    </NavigationMenuPrimitive.Link>
                  </li>
                ))}
              </ul>
            </NavigationMenuPrimitive.Content>
          </NavigationMenuPrimitive.Item>
        ) : (
          <NavigationMenuPrimitive.Item key={typeof item.to === "string" ? item.to : index}>
            <NavigationMenuPrimitive.Link asChild>
              <NavLink to={item.to} className={({ isActive }) => cn("inline-flex min-h-9 cursor-pointer items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isActive && "bg-muted text-foreground")}>
                {item.label}
              </NavLink>
            </NavigationMenuPrimitive.Link>
          </NavigationMenuPrimitive.Item>
        ))}
      </NavigationMenuPrimitive.List>
      <NavigationMenuPrimitive.Indicator className="absolute left-0 top-full z-10 flex h-2 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=visible]:fade-in-0 data-[state=hidden]:fade-out-0">
        <div className="relative top-1 size-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
      </NavigationMenuPrimitive.Indicator>
      <div className={cn("absolute flex justify-start", orientation === "vertical" ? "left-full top-0 ml-2" : "left-0 top-full w-full")}>
        <NavigationMenuPrimitive.Viewport className={cn("relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg transition-[width,height] duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", orientation === "horizontal" && "mt-2")} />
      </div>
    </NavigationMenuPrimitive.Root>
  )
}

export { NavigationMenu }
export type { NavigationMenuProps, NavigationMenuItem, NavigationMenuLinkItem }
