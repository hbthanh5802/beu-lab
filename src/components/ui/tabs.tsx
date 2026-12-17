import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

type TabItem = {
  value: string
  label: React.ReactNode
  content: React.ReactNode
  disabled?: boolean
}

type TabsProps = Pick<React.ComponentProps<typeof TabsPrimitive.Root>, "value" | "defaultValue" | "onValueChange" | "orientation" | "dir"> & {
  tabs: TabItem[]
  className?: string
}

function Tabs({ tabs, className, orientation = "horizontal", defaultValue, ...props }: TabsProps) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      defaultValue={defaultValue ?? tabs[0]?.value}
      className={cn("grid gap-3", orientation === "vertical" && "grid-cols-[auto_minmax(0,1fr)] items-start", className)}
      {...props}
    >
      <TabsPrimitive.List
        data-slot="tabs-list"
        className={cn("flex gap-1 rounded-lg bg-muted p-1", orientation === "vertical" ? "w-44 flex-col" : "w-fit max-w-full flex-row overflow-x-auto")}
      >
        {tabs.map((tab) => (
          <TabsPrimitive.Trigger key={tab.value} value={tab.value} disabled={tab.disabled} asChild>
            <Button
              type="button"
              variant="ghost"
              disabled={tab.disabled}
              className={cn("justify-start data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm", orientation === "vertical" && "w-full")}
            >
              {tab.label}
            </Button>
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {tabs.map((tab) => (
        <TabsPrimitive.Content
          key={tab.value}
          value={tab.value}
          data-slot="tabs-content"
          className="min-w-0 rounded-lg border border-border p-5 text-sm leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {tab.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  )
}

export { Tabs }
export type { TabsProps, TabItem }
