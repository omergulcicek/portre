import { useEffect, useMemo, useRef, useState } from "react"

import { EXPRESSIONS, LOOKS } from "@/features/portraits/constants/expressions.constants"
import { mixExpressions } from "@/features/portraits/helpers/mix-expressions"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import { restMouth } from "@/features/portraits/helpers/rest-mouth"
import type { ExpressionName, LookName, Portrait } from "@/features/portraits/types/portrait.types"

/** How long the face takes to reach another expression, in milliseconds. */
export const GLIDE_TIME = 380
/** A fright and a blink are quick. */
const DURATIONS: Partial<Record<ExpressionName, number>> = { startled: 140, blinking: 110 }

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

/** Glides to a new expression from wherever the face is now, even in the middle of a change. */
export function useExpression(
  name: ExpressionName,
  look: LookName | undefined,
  animated: boolean,
  mouth: Portrait["mouth"] = "smile"
) {
  // The same object for the same face, or every render would start the glide again.
  const target = useMemo(
    () => ({ ...restMouth(EXPRESSIONS[name], mouth), ...(look && LOOKS[look]) }),
    [name, look, mouth]
  )
  const [shown, setShown] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    if (!animated || from === target) return

    const still = prefersStill()
    const duration = DURATIONS[name] ?? GLIDE_TIME
    const startedAt = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const progress = still ? 1 : Math.min(1, Math.max(0, (now - startedAt) / duration))
      current.current = progress === 1 ? target : mixExpressions(from, target, easeInOut(progress))
      setShown(current.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    })

    return () => cancelAnimationFrame(frame)
  }, [name, target, animated])

  return animated ? shown : target
}
