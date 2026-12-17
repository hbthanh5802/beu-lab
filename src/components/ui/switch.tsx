import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { cn } from "cn"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"

type SwitchProps = Omit<React.ComponentProps<typeof SwitchPrimitive.Root>, "children"> & {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
}

function Switch({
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
}: SwitchProps) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined
  const invalid = Boolean(error) || Boolean(ariaInvalid && ariaInvalid !== "false")

  return (
    <Field orientation="horizontal" data-disabled={disabled || undefined} data-invalid={invalid || undefined} className="items-center justify-between">
      {(label || description || error) && (
        <FieldContent>
          {label && <FieldLabel htmlFor={controlId}>{label}{required && <span aria-hidden="true">*</span>}</FieldLabel>}
          {description && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
          {error && <FieldError id={errorId}>{error}</FieldError>}
        </FieldContent>
      )}
      <SwitchPrimitive.Root
        {...props}
        id={controlId}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
        data-slot="switch"
        className={cn(
          "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-input shadow-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-2 aria-invalid:ring-destructive/20",
          className
        )}
      >
        <SwitchPrimitive.Thumb className="pointer-events-none block size-4 translate-x-0.5 rounded-full bg-background shadow-sm ring-0 transition-transform data-[state=checked]:translate-x-4" />
      </SwitchPrimitive.Root>
    </Field>
  )
}

export { Switch, type SwitchProps }
