import * as React from "react"
import { Check, ChevronDown, ChevronUp } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"
import { cn } from "cn"
import { FieldControl, inputControlClasses } from "@/components/ui/input-control"

type SelectOption = {
  value: string
  label: React.ReactNode
  disabled?: boolean
}

type SelectProps = Omit<React.ComponentProps<typeof SelectPrimitive.Root>, "children"> & {
  options: SelectOption[]
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  placeholder?: string
  id?: string
  className?: string
  "aria-invalid"?: React.ComponentProps<"button">["aria-invalid"]
  "aria-describedby"?: string
}

function Select({
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  className,
  description,
  disabled,
  error,
  id,
  label,
  options,
  placeholder = "Chọn một mục",
  required,
  ...props
}: SelectProps) {
  return (
    <FieldControl
      id={id}
      label={label}
      description={description}
      error={error}
      disabled={disabled}
      required={required}
      ariaInvalid={ariaInvalid}
      ariaDescribedBy={ariaDescribedBy}
    >
      {(fieldProps) => (
        <SelectPrimitive.Root {...props} disabled={disabled} required={required}>
          <SelectPrimitive.Trigger
            {...fieldProps}
            data-slot="select-trigger"
            data-invalid={fieldProps["aria-invalid"] ? "true" : undefined}
            className={cn(
              inputControlClasses,
              "flex cursor-pointer items-center justify-between gap-2 text-left data-[placeholder]:text-muted-foreground [&>span]:truncate",
              className
            )}
          >
            <SelectPrimitive.Value placeholder={placeholder} />
            <SelectPrimitive.Icon asChild>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              data-slot="select-content"
              position="popper"
              sideOffset={4}
              className="relative z-50 max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-md"
            >
              <SelectPrimitive.ScrollUpButton className="flex h-7 cursor-pointer items-center justify-center bg-popover text-muted-foreground data-[disabled]:cursor-not-allowed">
                <ChevronUp className="size-4" aria-hidden="true" />
              </SelectPrimitive.ScrollUpButton>
              <SelectPrimitive.Viewport className="p-1">
                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    className="relative flex min-h-8 cursor-pointer items-center rounded-md py-1 pr-8 pl-2 text-sm outline-none select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
                  >
                    <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                    <span className="absolute right-2 flex size-4 items-center justify-center">
                      <SelectPrimitive.ItemIndicator>
                        <Check className="size-4" aria-hidden="true" />
                      </SelectPrimitive.ItemIndicator>
                    </span>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Viewport>
              <SelectPrimitive.ScrollDownButton className="flex h-7 cursor-pointer items-center justify-center bg-popover text-muted-foreground data-[disabled]:cursor-not-allowed">
                <ChevronDown className="size-4" aria-hidden="true" />
              </SelectPrimitive.ScrollDownButton>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
      )}
    </FieldControl>
  )
}

export { Select, type SelectOption }
