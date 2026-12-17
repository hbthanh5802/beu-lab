import * as React from "react"
import { cn } from "cn"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"

export const inputControlClasses = "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:cursor-pointer file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"

type FieldControlProps = {
  id?: string
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  disabled?: boolean
  required?: boolean
  ariaInvalid?: React.ComponentProps<"input">["aria-invalid"]
  ariaDescribedBy?: string
  children: (props: {
    id: string
    "aria-invalid": React.ComponentProps<"input">["aria-invalid"]
    "aria-describedby": string | undefined
  }) => React.ReactNode
}

function FieldControl({
  id,
  label,
  description,
  error,
  disabled,
  required,
  ariaInvalid,
  ariaDescribedBy,
  children,
}: FieldControlProps) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined
  const isInvalid = Boolean(error) || Boolean(ariaInvalid && ariaInvalid !== "false")

  return (
    <Field data-disabled={disabled || undefined} data-invalid={isInvalid || undefined}>
      {label && <FieldLabel htmlFor={controlId}>{label}{required && <span aria-hidden="true">*</span>}</FieldLabel>}
      {children({
        id: controlId,
        "aria-invalid": error ? true : ariaInvalid,
        "aria-describedby": describedBy,
      })}
      {description && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  )
}

function FieldControlInput({ className, ...props }: React.ComponentProps<"input">) {
  return <input {...props} className={cn(inputControlClasses, className)} />
}

export { FieldControl, FieldControlInput }
