import { useCallback, useEffect, useRef } from "react"
import type { RefObject } from "react"

import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import { AT_REST, isAtRest, push, swingOn } from "@/features/portraits/helpers/swing"

/** Slightly different, so the two earrings do not move as one. */
const EARS = [
  { name: "--swing-left", swingsPerSecond: 1.9 },
  { name: "--swing-right", swingsPerSecond: 2.15 }
] as const

/** After a hidden tab or a long frame, it goes on from where it was. */
const LONGEST_FRAME = 0.05

/**
 * Swings the earrings and the tassel inside `frame`: a little on every call of the returned function,
 * and for as long as the head is dizzy. The function takes the side of the click, from -1 to 1. Like
 * the gaze, it writes CSS variables and never re-renders.
 */
export function useSwing(frame: RefObject<HTMLElement | null>, dizzy: boolean) {
  const ears = useRef(EARS.map(() => AT_REST))
  const request = useRef<number>(undefined)
  const dizzySince = useRef<number>(undefined)

  const run = useCallback(() => {
    if (request.current !== undefined) return
    let last = performance.now()

    request.current = requestAnimationFrame(function step(now) {
      const time = Math.min(LONGEST_FRAME, Math.max(0, (now - last) / 1000))
      last = now
      const since = dizzySince.current
      const dizzyFor = since === undefined ? undefined : Math.max(0, (now - since) / 1000)
      ears.current = ears.current.map((ear, index) =>
        swingOn(ear, time, EARS[index]?.swingsPerSecond ?? 0, dizzyFor)
      )

      const resting = since === undefined && ears.current.every(isAtRest)
      if (resting) ears.current = EARS.map(() => AT_REST)
      EARS.forEach(({ name }, index) => {
        if (resting) frame.current?.style.removeProperty(name)
        else frame.current?.style.setProperty(name, `${ears.current[index]?.angle.toFixed(2)}deg`)
      })
      request.current = resting ? undefined : requestAnimationFrame(step)
    })
  }, [frame])

  useEffect(() => {
    if (!dizzy || prefersStill()) return
    dizzySince.current = performance.now()
    run()
    return () => {
      dizzySince.current = undefined
    }
  }, [dizzy, run])

  useEffect(
    () => () => {
      if (request.current !== undefined) cancelAnimationFrame(request.current)
      request.current = undefined
    },
    []
  )

  return useCallback(
    (side: number) => {
      if (prefersStill()) return
      ears.current = ears.current.map((ear) => push(ear, side))
      run()
    },
    [run]
  )
}
