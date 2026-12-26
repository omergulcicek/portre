import { useLayoutEffect, useRef, useState } from "react"
import type { RefObject } from "react"

import { FRAME_TIME } from "@/features/portraits/constants/frames.constants"
import type { Frame } from "@/features/portraits/constants/frames.constants"
import type { BodyFit } from "@/features/portraits/helpers/body-fit"
import { drawFrame } from "@/features/portraits/helpers/draw-frame"
import { mixFrames } from "@/features/portraits/helpers/frame-edge"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

/** What changes on the way: only the background around the character, or a bust into a full body. */
type Move = "frame" | "body"

/** Another height is another body in the same place, and that one stands on the ground from the start. */
const isSameView = (from: Frame, to: Frame) =>
  from.body === 1 && to.body === 1 && from.viewWidth === to.viewWidth

const moveBetween = (from: Frame, to: Frame): Move | undefined =>
  from.body !== to.body ? "body" : isSameView(from, to) ? undefined : "frame"

/**
 * Glides from one frame to another: the background changes its shape, and from a bust to a full body
 * the drawing zooms out around the head. On the way there, the bust and the body are both needed.
 */
export function useFrame(
  svg: RefObject<SVGSVGElement | null>,
  target: Frame,
  fit: BodyFit,
  animated: boolean
): Move | undefined {
  const current = useRef(target)
  const latestFit = useRef(fit)
  const onTheWay = useRef(false)
  const [last, setLast] = useState(target)
  const [moving, setMoving] = useState<Move>()

  if (last !== target) {
    setLast(target)
    // Who changes their mind halfway is still on the way from the first frame.
    const next = moveBetween(last, target)
    setMoving(animated ? (moving === "body" ? moving : (next ?? moving)) : undefined)
  }

  useLayoutEffect(() => {
    latestFit.current = fit
  })

  // Before the browser paints, or the end of the way would flash up at its start.
  useLayoutEffect(() => {
    const drawing = svg.current
    // Who changes their mind before the first step is there already, but still shows both bodies.
    if (!drawing || (current.current === target && !onTheWay.current)) return
    onTheWay.current = true
    const from = isSameView(current.current, target)
      ? { ...current.current, drop: target.drop }
      : current.current
    const still = !animated || current.current === target || prefersStill()
    const show = (frame: Frame) => {
      current.current = frame
      drawFrame(drawing, frame, latestFit.current)
    }
    show(still ? target : from)

    const startedAt = performance.now()
    let request = requestAnimationFrame(function step(now) {
      const progress = still ? 1 : Math.min(1, Math.max(0, (now - startedAt) / FRAME_TIME))
      show(progress === 1 ? target : mixFrames(from, target, easeInOut(progress)))
      if (progress < 1) request = requestAnimationFrame(step)
      else {
        onTheWay.current = false
        setMoving(undefined)
      }
    })
    return () => cancelAnimationFrame(request)
  }, [svg, target, animated])

  return moving
}
