import { useLayoutEffect, useRef, useState } from "react"
import type { RefObject } from "react"

import type { Frame } from "@/features/portraits/constants/frames.constants"
import type { BodyFit } from "@/features/portraits/helpers/body-fit"
import { drawFrame } from "@/features/portraits/helpers/draw-frame"
import { mixFrames } from "@/features/portraits/helpers/frame-edge"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"

/** As long as the change of the size around it, in Portre.tsx and portre.css. */
const DURATION = 520

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

/**
 * Glides from one frame to another: the background changes its shape, and from a bust to a full body
 * the drawing zooms out around the head. True on the way, when the bust and the body are both needed.
 */
export function useFrame(
  svg: RefObject<SVGSVGElement | null>,
  target: Frame,
  fit: BodyFit,
  animated: boolean
): boolean {
  const current = useRef(target)
  const latestFit = useRef(fit)
  const [last, setLast] = useState(target)
  const [moving, setMoving] = useState(false)

  if (last !== target) {
    setLast(target)
    setMoving(animated)
  }

  useLayoutEffect(() => {
    latestFit.current = fit
  })

  // Before the browser paints, or the end of the way would flash up at its start.
  useLayoutEffect(() => {
    const drawing = svg.current
    if (!drawing || current.current === target) return
    const { body, viewWidth } = current.current
    const sameView = body === 1 && target.body === 1 && viewWidth === target.viewWidth
    // Another height is another body, and that one stands on the ground from the start.
    const from = sameView ? { ...current.current, drop: target.drop } : current.current
    const still = !animated || prefersStill()
    const show = (frame: Frame) => {
      current.current = frame
      drawFrame(drawing, frame, latestFit.current)
    }
    show(still ? target : from)

    const startedAt = performance.now()
    let request = requestAnimationFrame(function step(now) {
      const progress = still ? 1 : Math.min(1, Math.max(0, (now - startedAt) / DURATION))
      show(progress === 1 ? target : mixFrames(from, target, easeInOut(progress)))
      if (progress < 1) request = requestAnimationFrame(step)
      else setMoving(false)
    })
    return () => cancelAnimationFrame(request)
  }, [svg, target, animated])

  return moving
}
