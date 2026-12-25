import { MOUTHS } from "@/features/portraits/constants/expressions.constants"
import type { Expression } from "@/features/portraits/constants/expressions.constants"

const { smirk } = MOUTHS

/** A face at rest that is happy on one side and sad on the other. Any other expression keeps its own mouth. */
export function halfSmile(expression: Expression): Expression {
  const { mouthLeft, mouthRight, mouthUpper, mouthLower } = expression
  const away =
    Math.abs(mouthLeft - smirk.mouthLeft) +
    Math.abs(mouthRight - smirk.mouthRight) +
    Math.abs(mouthUpper - smirk.mouthUpper) +
    Math.abs(mouthLower - smirk.mouthLower)
  // Less and less on the way to another mouth, so nothing jumps.
  const part = Math.max(0, 1 - away / 16)
  const to = (from: number, end: number) => from + (end - from) * part

  return {
    ...expression,
    mouthX: to(expression.mouthX, 201),
    mouthLeft: to(mouthLeft, 254),
    mouthRight: to(mouthRight, 245.5),
    mouthUpper: to(mouthUpper, 253),
    mouthLower: to(mouthLower, 253),
    mouthWave: to(expression.mouthWave, 6),
    // The brow above the sad side falls to the outside, and the other one rises.
    leftBrowOuter: to(expression.leftBrowOuter, expression.leftBrowOuter + 1),
    leftBrowInner: to(expression.leftBrowInner, expression.leftBrowInner - 2),
    rightBrowMiddle: to(expression.rightBrowMiddle, expression.rightBrowMiddle - 2),
    // Calm, heavy lids.
    eyeUpper: to(expression.eyeUpper, Math.max(expression.eyeUpper, -20))
  }
}
