import { useEffect, useState } from "react"

/** Whether an element starts above the upper edge of the window, so the way to it is up. */
export function useIsAbove(id: string) {
  const [isAbove, setIsAbove] = useState(false)

  useEffect(() => {
    const element = document.getElementById(id)
    if (!element || !("IntersectionObserver" in window)) return
    // Everything above the window counts and the window does not, so a jump past it is reported too.
    const observer = new IntersectionObserver(
      ([entry]) => entry && setIsAbove(entry.isIntersecting),
      { rootMargin: "100000px 0px -100% 0px" }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [id])

  return isAbove
}
