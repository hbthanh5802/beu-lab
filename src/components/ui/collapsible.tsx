import * as React from "react"
import { ChevronDown } from "lucide-react"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

type CollapsibleProps = Omit<React.ComponentProps<typeof CollapsiblePrimitive.Root>, "children"> & {
  title: React.ReactNode
  children: React.ReactNode
  className?: string
}

function Collapsible({ title, children, className, disabled, ...props }: CollapsibleProps) {
  return (
    <CollapsiblePrimitive.Root data-slot="collapsible" disabled={disabled} className={cn("overflow-hidden rounded-lg border border-border", className)} {...props}>
      <CollapsiblePrimitive.Trigger asChild>
        <Button
          type="button"
          variant="ghost"
          disabled={disabled}
          className="group/collapsible-trigger w-full justify-between rounded-none px-4 text-left"
        >
          {title}
          <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]/collapsible-trigger:rotate-180" aria-hidden="true" />
        </Button>
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Content
        data-slot="collapsible-content"
        className="overflow-hidden border-t border-border px-4 py-3 text-sm leading-6 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:animate-none"
      >
        {children}
      </CollapsiblePrimitive.Content>
    </CollapsiblePrimitive.Root>
  )
}

export { Collapsible }
export type { CollapsibleProps }
