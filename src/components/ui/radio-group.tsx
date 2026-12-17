import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { cn } from "cn"
import { FieldDescription, FieldError, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"

type RadioOption = {
  value: string
  label: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
}

type RadioGroupProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Root>, "children"> & {
  options: RadioOption[]
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
}

function RadioGroup({
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  className,
  description,
  disabled,
  error,
  id,
  label,
  options,
  orientation = "vertical",
  required,
  ...props
}: RadioGroupProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const labelId = label ? `${groupId}-label` : undefined
  const descriptionId = description ? `${groupId}-description` : undefined
  const errorId = error ? `${groupId}-error` : undefined
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined
  const invalid = Boolean(error) || Boolean(ariaInvalid && ariaInvalid !== "false")

  return (
    <FieldSet data-disabled={disabled || undefined} data-invalid={invalid || undefined} className="gap-2">
      {label && <FieldLegend id={labelId} variant="label">{label}{required && <span aria-hidden="true">*</span>}</FieldLegend>}
      {description && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
      <RadioGroupPrimitive.Root
        {...props}
        id={groupId}
        disabled={disabled}
        required={required}
        orientation={orientation}
        aria-labelledby={labelId ?? ariaLabelledBy}
        aria-describedby={describedBy}
        aria-invalid={error ? true : ariaInvalid}
        data-slot="radio-group"
        className={cn(
          "flex gap-3 data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col",
          className
        )}
      >
        {options.map((option, index) => {
          const optionId = `${groupId}-option-${index}`
          const optionDescriptionId = option.description ? `${optionId}-description` : undefined

          return (
            <div key={option.value} className="flex items-start gap-2">
              <RadioGroupPrimitive.Item
                id={optionId}
                value={option.value}
                disabled={disabled || option.disabled}
                aria-describedby={optionDescriptionId}
                className="peer mt-0.5 grid size-4 shrink-0 cursor-pointer place-items-center rounded-full border border-input bg-background outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=checked]:border-primary disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive"
              >
                <RadioGroupPrimitive.Indicator className="grid place-items-center">
                  <span className="size-2 rounded-full bg-primary" />
                </RadioGroupPrimitive.Indicator>
              </RadioGroupPrimitive.Item>
              <div className="grid gap-1">
                <FieldLabel htmlFor={optionId} className={disabled || option.disabled ? "cursor-not-allowed" : undefined}>
                  {option.label}
                </FieldLabel>
                {option.description && <FieldDescription id={optionDescriptionId}>{option.description}</FieldDescription>}
              </div>
            </div>
          )
        })}
      </RadioGroupPrimitive.Root>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </FieldSet>
  )
}

export { RadioGroup, type RadioGroupProps, type RadioOption }
