import { useEffect, useState } from "react"
import type { RefObject } from "react"

/**
 * Whether any part of the element is on the screen. False until the browser says so. A negative `margin`
 * waits until it is that far inside.
 */
export function useOnScreen(ref: RefObject<HTMLElement | null>, margin = "0px") {
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        setOnScreen(entries.at(-1)?.isIntersecting ?? false)
      },
      { rootMargin: margin }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, margin])

  return onScreen
}
