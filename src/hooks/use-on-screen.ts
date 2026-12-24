import { useEffect, useState } from "react"
import type { RefObject } from "react"

/** Whether any part of the element is on the screen. False until the browser says so. */
export function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver((entries) => {
      setOnScreen(entries.at(-1)?.isIntersecting ?? false)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])

  return onScreen
}
