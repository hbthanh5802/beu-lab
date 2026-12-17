import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"
import { cn } from "cn"
import { Field, FieldDescription, FieldError } from "@/components/ui/field"

type SliderProps = Omit<
  React.ComponentProps<typeof SliderPrimitive.Root>,
  "value" | "defaultValue" | "onValueChange" | "onValueCommit" | "minStepsBetweenThumbs" | "preserveThumbOrder" | "children"
> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  onValueCommit?: (value: number) => void
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  "aria-label"?: string
}

function Slider({
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  className,
  defaultValue,
  description,
  disabled,
  error,
  id,
  label,
  max = 100,
  min = 0,
  onValueChange,
  onValueCommit,
  step = 1,
  value,
  ...props
}: SliderProps) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const labelId = label ? `${controlId}-label` : undefined
  const descriptionId = description ? `${controlId}-description` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const describedBy = [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined
  const invalid = Boolean(error) || Boolean(ariaInvalid && ariaInvalid !== "false")

  return (
    <Field data-disabled={disabled || undefined} data-invalid={invalid || undefined}>
      {label && <div id={labelId} className="w-fit text-sm font-medium">{label}</div>}
      {description && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
      <SliderPrimitive.Root
        {...props}
        id={controlId}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={value === undefined ? undefined : [value]}
        defaultValue={defaultValue === undefined ? undefined : [defaultValue]}
        onValueChange={(values) => onValueChange?.(values[0] ?? min)}
        onValueCommit={(values) => onValueCommit?.(values[0] ?? min)}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
        data-slot="slider"
        className={cn("relative flex h-5 w-full touch-none items-center select-none", disabled ? "cursor-not-allowed" : "cursor-pointer", className)}
      >
        <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary">
          <SliderPrimitive.Range className="absolute h-full bg-primary" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          aria-labelledby={labelId}
          aria-label={labelId ? undefined : ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={error ? true : ariaInvalid}
          className="block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </SliderPrimitive.Root>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  )
}

export { Slider, type SliderProps }
