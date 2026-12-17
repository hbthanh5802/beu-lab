import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { Tooltip as TooltipPrimitive } from 'radix-ui'

const TooltipProvider = TooltipPrimitive.Provider

type TooltipProps = Pick<ComponentProps<typeof TooltipPrimitive.Content>, 'side' | 'align' | 'sideOffset'> & {
  trigger: ReactElement
  children: ReactNode
  showArrow?: boolean
}

function Tooltip({ trigger, children, side, align, sideOffset = 5, showArrow = true }: TooltipProps) {
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>{trigger}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content side={side} align={align} sideOffset={sideOffset}
          className="z-50 max-w-xs origin-(--radix-tooltip-content-transform-origin) rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground motion-safe:data-[state=delayed-open]:animate-in motion-safe:data-[state=instant-open]:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-150 motion-safe:ease-out motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:duration-100">
          {children}
          {showArrow && <TooltipPrimitive.Arrow width={10} height={5} className="fill-primary" />}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}

export { Tooltip, TooltipProvider, type TooltipProps }
