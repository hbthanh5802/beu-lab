import * as React from "react"
import { FieldControl, FieldControlInput } from "@/components/ui/input-control"

type InputProps = React.ComponentProps<"input"> & {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
}

function Input({
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  description,
  disabled,
  error,
  id,
  label,
  required,
  type,
  ...props
}: InputProps) {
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
      {(fieldProps) => <FieldControlInput {...props} {...fieldProps} type={type} required={required} disabled={disabled} data-slot="input" />}
    </FieldControl>
  )
}

export { Input }
