import { useEffect, useRef } from "react"

/** The portrait is never taller than this, so there is nothing left to shrink. */
const MOST = 256

/**
 * Writes how far a sticky box has moved from its own place to `--shrunk`. A portrait that gets
 * smaller by just as much keeps its lower edge in place on the page, so nothing around it jumps.
 */
export function useShrink() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = ref.current
    const main = box?.closest("main")
    if (!box || !main) return

    const update = () => {
      const place = main.getBoundingClientRect().top + parseFloat(getComputedStyle(main).paddingTop)
      const moved = Math.min(MOST, Math.max(0, box.getBoundingClientRect().top - place))
      box.style.setProperty("--shrunk", `${moved}px`)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return ref
}
