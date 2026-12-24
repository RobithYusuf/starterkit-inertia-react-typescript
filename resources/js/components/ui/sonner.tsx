import { useAlertPosition } from "@/hooks/use-alert-position"
import { useAppearance } from "@/hooks/use-appearance"
import { router } from "@inertiajs/react"
import { useEffect } from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"

/**
 * Shows the toasts sent by `$this->toast()` in a controller. To show one from the
 * frontend, call `toast.success('...')` from the "sonner" package.
 */
function Toaster(props: ToasterProps) {
  const { appearance } = useAppearance()
  const { position } = useAlertPosition()

  useEffect(
    () =>
      router.on("flash", ({ detail: { flash } }) => {
        if (flash.toast) {
          toast[flash.toast.type](flash.toast.message)
        }
      }),
    []
  )

  return (
    <Sonner
      theme={appearance}
      position={position}
      richColors
      closeButton
      {...props}
    />
  )
}

export { Toaster }
