import * as React from "react"
import { Check, Minus } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { cn } from "cn"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"

type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxPrimitive.Root>, "children"> & {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
}

function Checkbox({
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  className,
  description,
  disabled,
  error,
  id,
  label,
  required,
  ...props
}: CheckboxProps) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined
  const invalid = Boolean(error) || Boolean(ariaInvalid && ariaInvalid !== "false")

  return (
    <Field orientation="horizontal" data-disabled={disabled || undefined} data-invalid={invalid || undefined}>
      <CheckboxPrimitive.Root
        {...props}
        id={controlId}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
        data-slot="checkbox"
        className={cn(
          "peer size-4 shrink-0 cursor-pointer rounded-[4px] border border-input bg-background shadow-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
          className
        )}
      >
        <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current data-[state=indeterminate]:[&>svg:first-child]:hidden data-[state=indeterminate]:[&>svg:last-child]:block">
          <Check className="size-3.5" aria-hidden="true" />
          <Minus className="hidden size-3.5" aria-hidden="true" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {(label || description || error) && (
        <FieldContent className="gap-1">
          {label && <FieldLabel htmlFor={controlId}>{label}{required && <span aria-hidden="true">*</span>}</FieldLabel>}
          {description && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
          {error && <FieldError id={errorId}>{error}</FieldError>}
        </FieldContent>
      )}
    </Field>
  )
}

export { Checkbox, type CheckboxProps }
