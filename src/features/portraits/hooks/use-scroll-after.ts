import { useEffect, useRef } from "react"

import { scrollToSection } from "@/features/portraits/helpers/scroll-to-section"

/** Anything the visitor does in the meantime: then they are busy, and the page stays where it is. */
const BUSY = ["pointerdown", "wheel", "touchmove", "keydown"] as const

/** Scrolls to a part of the page a while after the call. */
export function useScrollAfter(id: string, delay: number) {
  const cancel = useRef<() => void>(undefined)

  useEffect(() => () => cancel.current?.(), [])

  return () => {
    cancel.current?.()
    const stop = () => {
      clearTimeout(timer)
      for (const type of BUSY) window.removeEventListener(type, stop)
    }
    const timer = setTimeout(() => {
      stop()
      scrollToSection(id)
    }, delay)
    for (const type of BUSY) window.addEventListener(type, stop, { passive: true })
    cancel.current = stop
  }
}
