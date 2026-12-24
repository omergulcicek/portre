import { useEffect, useRef } from "react"

const REACH = 7

/**
 * Points the pupils at the pointer. It writes CSS variables instead of state, so moving the
 * mouse never re-renders the drawing.
 */
export function useGaze(enabled: boolean) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!enabled || !svg) return

    const onMove = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect()
      const x = event.clientX - (box.left + box.width / 2)
      const y = event.clientY - (box.top + box.height / 2)
      const distance = Math.hypot(x, y)
      // Close to the face the eyes move less, so they do not jump when the pointer crosses it.
      const pull = distance === 0 ? 0 : (REACH * Math.min(1, distance / (box.width / 2))) / distance
      svg.style.setProperty("--gaze-x", `${x * pull}px`)
      svg.style.setProperty("--gaze-y", `${y * pull}px`)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      svg.style.removeProperty("--gaze-x")
      svg.style.removeProperty("--gaze-y")
    }
  }, [enabled])

  return ref
}
