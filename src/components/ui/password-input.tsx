import * as React from "react"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { cn } from "cn"
import { FieldControl, FieldControlInput } from "@/components/ui/input-control"

type PasswordInputProps = Omit<React.ComponentProps<"input">, "type"> & {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
}

function PasswordInput({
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
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false)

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
        <div className="relative w-full">
          <FieldControlInput
            {...props}
            {...fieldProps}
            type={isVisible ? "text" : "password"}
            required={required}
            disabled={disabled}
            data-slot="password-input"
            className={cn("pr-10", className)}
          />
          <button
            type="button"
            aria-label="Hiện/ẩn mật khẩu"
            aria-pressed={isVisible}
            disabled={disabled}
            onClick={() => setIsVisible((visible) => !visible)}
            className="absolute right-0.5 top-1/2 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isVisible ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
          </button>
        </div>
      )}
    </FieldControl>
  )
}

export { PasswordInput }
