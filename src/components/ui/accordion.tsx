import * as React from "react"
import { ChevronDown } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

type AccordionItem = {
  value: string
  title: React.ReactNode
  content: React.ReactNode
  disabled?: boolean
}

type AccordionBaseProps = {
  items: AccordionItem[]
  disabled?: boolean
  className?: string
}

type AccordionProps = AccordionBaseProps & (
  | {
      type?: "single"
      value?: string
      defaultValue?: string
      onValueChange?: (value: string) => void
      collapsible?: boolean
    }
  | {
      type: "multiple"
      value?: string[]
      defaultValue?: string[]
      onValueChange?: (value: string[]) => void
    }
)

function AccordionItems({ items, disabled }: Pick<AccordionBaseProps, "items" | "disabled">) {
  return <>
    {items.map((item) => (
      <AccordionPrimitive.Item
        key={item.value}
        value={item.value}
        disabled={disabled || item.disabled}
        data-slot="accordion-item"
        className="border-b border-border last:border-b-0"
      >
        <AccordionPrimitive.Header data-slot="accordion-header" className="flex">
          <AccordionPrimitive.Trigger asChild>
            <Button
              type="button"
              variant="ghost"
              disabled={disabled || item.disabled}
              className="group/accordion-trigger w-full justify-between rounded-none px-4 text-left"
            >
              {item.title}
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/accordion-trigger:rotate-180" aria-hidden="true" />
            </Button>
          </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
        <AccordionPrimitive.Content
          data-slot="accordion-content"
          className="overflow-hidden px-4 pb-4 text-sm leading-6"
        >
          {item.content}
        </AccordionPrimitive.Content>
      </AccordionPrimitive.Item>
    ))}
  </>
}

function Accordion(props: AccordionProps) {
  const { items, disabled, className } = props
  const rootClassName = cn("overflow-hidden rounded-xl border border-border", className)

  if (props.type === "multiple") {
    return (
      <AccordionPrimitive.Root
        data-slot="accordion"
        type="multiple"
        value={props.value}
        defaultValue={props.defaultValue}
        onValueChange={props.onValueChange}
        disabled={disabled}
        className={rootClassName}
      >
        <AccordionItems items={items} disabled={disabled} />
      </AccordionPrimitive.Root>
    )
  }

  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      type="single"
      value={props.value}
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
      collapsible={props.collapsible}
      disabled={disabled}
      className={rootClassName}
    >
      <AccordionItems items={items} disabled={disabled} />
    </AccordionPrimitive.Root>
  )
}

export { Accordion }
export type { AccordionProps, AccordionItem }
