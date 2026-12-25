import { useEffect, useRef } from "react"

/** A real pointer, and motion is welcome. */
const MAY_TILT = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"

/** The largest turn, in degrees. */
const TILT = { x: 8, y: 10 }

/**
 * Turns the `.card-tilt-inner` in the element towards the mouse and moves the light of its
 * `.card-light` layers along. It writes styles instead of state, once per frame at most, and nothing
 * while the mouse rests or is elsewhere.
 */
export function useCardTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const card = ref.current
    const inner = card?.querySelector<HTMLElement>(".card-tilt-inner")
    if (!card || !inner) return
    const lights = card.querySelectorAll<HTMLElement>(".card-light")
    let pointer = { x: 0, y: 0 }
    let frame = 0

    const tilt = () => {
      frame = 0
      // The card itself stays flat, so its box does not move with the turn.
      const box = card.getBoundingClientRect()
      const share = (value: number) => Math.min(1, Math.max(0, value))
      const x = share((pointer.x - box.left) / box.width)
      const y = share((pointer.y - box.top) / box.height)
      inner.style.transform = `rotateX(${((0.5 - y) * 2 * TILT.x).toFixed(2)}deg) rotateY(${((x - 0.5) * 2 * TILT.y).toFixed(2)}deg)`
      for (const light of lights) {
        light.style.setProperty("--light-x", `${(x * 100).toFixed(1)}%`)
        light.style.setProperty("--light-y", `${(y * 100).toFixed(1)}%`)
      }
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      if (card.dataset.tilting === undefined) {
        if (!window.matchMedia(MAY_TILT).matches) return
        card.dataset.tilting = ""
      }
      pointer = { x: event.clientX, y: event.clientY }
      frame ||= requestAnimationFrame(tilt)
    }

    const leave = () => {
      cancelAnimationFrame(frame)
      frame = 0
      delete card.dataset.tilting
      inner.style.removeProperty("transform")
      for (const light of lights) {
        light.style.removeProperty("--light-x")
        light.style.removeProperty("--light-y")
      }
    }

    card.addEventListener("pointermove", move, { passive: true })
    card.addEventListener("pointerleave", leave)
    return () => {
      card.removeEventListener("pointermove", move)
      card.removeEventListener("pointerleave", leave)
      leave()
    }
  }, [])

  return ref
}
