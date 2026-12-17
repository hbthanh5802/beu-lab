import * as React from "react"
import { UserRound } from "lucide-react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { cn } from "cn"

const avatarSizes = {
  sm: "size-8 text-xs",
  default: "size-9 text-sm",
  lg: "size-12 text-base",
} as const

type AvatarProps = Omit<React.ComponentProps<typeof AvatarPrimitive.Root>, "children"> & {
  src?: string
  alt?: string
  fallback?: React.ReactNode
  size?: keyof typeof avatarSizes
}

function Avatar({ alt = "", className, fallback, size = "default", src, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative flex shrink-0 overflow-hidden rounded-full bg-muted text-muted-foreground", avatarSizes[size], className)}
      {...props}
    >
      {src && <AvatarPrimitive.Image data-slot="avatar-image" src={src} alt={alt} className="aspect-square size-full object-cover" />}
      <AvatarPrimitive.Fallback data-slot="avatar-fallback" className="flex size-full items-center justify-center rounded-full bg-muted">
        {fallback ?? <UserRound aria-hidden="true" className="size-1/2" />}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  )
}

export { Avatar, type AvatarProps }
