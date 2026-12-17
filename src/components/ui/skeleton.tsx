import * as React from "react"
import { cn } from "cn"

const skeletonVariants = {
  text: "h-4 w-full rounded-md",
  circular: "size-10 rounded-full",
  rectangular: "h-12 w-full rounded-md",
  rounded: "h-12 w-full rounded-xl",
} as const

const skeletonAnimations = {
  pulse: "motion-safe:animate-pulse",
  wave: "overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[skeleton-wave_1.5s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-foreground/10 before:to-transparent",
  none: "",
} as const

type SkeletonProps = Omit<React.ComponentProps<"div">, "children"> & {
  variant?: keyof typeof skeletonVariants
  animation?: keyof typeof skeletonAnimations
  width?: string | number
  height?: string | number
}

function Skeleton({
  animation = "pulse",
  "aria-hidden": ariaHidden,
  className,
  height,
  style,
  variant = "rectangular",
  width,
  ...props
}: SkeletonProps) {
  return (
    <div
      {...props}
      aria-hidden={ariaHidden ?? true}
      data-slot="skeleton"
      data-animation={animation}
      className={cn("relative bg-muted", skeletonVariants[variant], skeletonAnimations[animation], className)}
      style={{ width, height, ...style }}
    />
  )
}

export { Skeleton, type SkeletonProps }
