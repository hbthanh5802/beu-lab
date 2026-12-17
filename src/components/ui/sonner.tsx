import { lazy, Suspense } from "react"
import type { ToasterProps } from "sonner"

type SonnerProps = Pick<ToasterProps, "position" | "duration" | "closeButton" | "richColors" | "theme">

const SonnerToaster = lazy(() => import("sonner").then(({ Toaster: Component }) => ({ default: Component })))

function Toaster({
  closeButton = false,
  duration = 4000,
  position = "top-right",
  richColors = true,
  theme = "system",
}: SonnerProps) {
  return <Suspense fallback={null}><SonnerToaster closeButton={closeButton} duration={duration} position={position} richColors={richColors} theme={theme} /></Suspense>
}

export { Toaster, type SonnerProps }
