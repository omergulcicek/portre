import { useEffect, useRef, useState } from "react"

import { FRAMES } from "@/features/portraits/constants/frames.constants"
import type { Frame } from "@/features/portraits/constants/frames.constants"
import { mixFrames } from "@/features/portraits/helpers/frame-edge"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"

const DURATION = 420

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

/** The frame, or a step on the way to it: the background gets lower while the hair comes out of it. */
export function useFrame(name: keyof typeof FRAMES, animated: boolean): Frame {
  const target: Frame = FRAMES[name]
  const [shown, setShown] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    if (from === target) return
    const still = !animated || prefersStill()
    const startedAt = performance.now()
    let request = requestAnimationFrame(function step(now) {
      const progress = still ? 1 : Math.min(1, Math.max(0, (now - startedAt) / DURATION))
      current.current = progress === 1 ? target : mixFrames(from, target, easeInOut(progress))
      setShown(current.current)
      if (progress < 1) request = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(request)
  }, [target, animated])

  return animated ? shown : target
}
