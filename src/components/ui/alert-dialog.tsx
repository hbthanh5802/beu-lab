import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "radix-ui"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

type AlertDialogProps = Omit<React.ComponentProps<typeof AlertDialogPrimitive.Root>, "children"> & {
  trigger?: React.ReactElement
  title: React.ReactNode
  description: React.ReactNode
  children?: React.ReactNode
  confirmLabel?: string
  cancelLabel?: string
  confirmVariant?: React.ComponentProps<typeof Button>["variant"]
  onConfirm: () => void
  className?: string
}

function AlertDialog({ trigger, title, description, children, confirmLabel = "Xác nhận", cancelLabel = "Hủy", confirmVariant = "destructive", onConfirm, className, ...props }: AlertDialogProps) {
  return (
    <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props}>
      {trigger && <AlertDialogPrimitive.Trigger asChild>{trigger}</AlertDialogPrimitive.Trigger>}
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <AlertDialogPrimitive.Content
          data-slot="alert-dialog-content"
          className={cn("fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-border bg-background p-6 text-foreground shadow-lg outline-none duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", className)}
        >
          <div className="flex flex-col gap-2 text-left">
            <AlertDialogPrimitive.Title className="text-lg font-semibold leading-none tracking-tight">{title}</AlertDialogPrimitive.Title>
            <AlertDialogPrimitive.Description className="text-sm leading-relaxed text-muted-foreground">{description}</AlertDialogPrimitive.Description>
          </div>
          {children}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AlertDialogPrimitive.Cancel asChild><Button variant="outline">{cancelLabel}</Button></AlertDialogPrimitive.Cancel>
            <AlertDialogPrimitive.Action asChild><Button variant={confirmVariant} onClick={onConfirm}>{confirmLabel}</Button></AlertDialogPrimitive.Action>
          </div>
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  )
}

export { AlertDialog }
export type { AlertDialogProps }
