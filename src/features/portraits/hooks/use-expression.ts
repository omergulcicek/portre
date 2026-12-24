import { useEffect, useMemo, useRef, useState } from "react"

import { EXPRESSIONS, LOOKS } from "@/features/portraits/constants/expressions.constants"
import { mixExpressions } from "@/features/portraits/helpers/mix-expressions"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import type { ExpressionName, LookName } from "@/features/portraits/types/portrait.types"

/** How long the face takes to reach another expression, in milliseconds. */
export const GLIDE_TIME = 380
/** Filling the cheeks takes time, and letting the air out does not. */
const DURATIONS: Partial<Record<ExpressionName, number>> = { puffed: 1900, blowing: 260 }

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const easeOut = (t: number) => 1 - (1 - t) ** 2

/** Glides to a new expression from wherever the face is now, even in the middle of a change. */
export function useExpression(name: ExpressionName, look: LookName | undefined, animated: boolean) {
  // The same object for the same face, or every render would start the glide again.
  const target = useMemo(
    () => (look ? { ...EXPRESSIONS[name], ...LOOKS[look] } : EXPRESSIONS[name]),
    [name, look]
  )
  const [shown, setShown] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    if (!animated || from === target) return

    const still = prefersStill()
    const duration = DURATIONS[name] ?? GLIDE_TIME
    // The cheeks fill quickly at first, so even a short hold shows.
    const ease = name === "puffed" ? easeOut : easeInOut
    const startedAt = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const progress = still ? 1 : Math.min(1, Math.max(0, (now - startedAt) / duration))
      current.current = progress === 1 ? target : mixExpressions(from, target, ease(progress))
      setShown(current.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    })

    return () => cancelAnimationFrame(frame)
  }, [name, target, animated])

  return animated ? shown : target
}
