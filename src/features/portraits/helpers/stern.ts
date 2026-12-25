import type { Expression } from "@/features/portraits/constants/expressions.constants"

/** A mouth in one straight line looks harsh under a mustache, so it bends a little. */
function softened({ mouthLeft, mouthRight, mouthUpper, mouthLower }: Expression) {
  const heights = [mouthLeft, mouthRight, mouthUpper, mouthLower]
  // Less and less for one that is no line, so that it glides into any other.
  const bend = 3 * Math.max(0, 1 - (Math.max(...heights) - Math.min(...heights)) / 8)
  return {
    mouthLeft: mouthLeft - bend,
    mouthRight: mouthRight - bend,
    mouthUpper: mouthUpper + bend,
    mouthLower: mouthLower + bend
  }
}

/** The same expression with a keen gaze: only the lids and the brows are a little lower, or it would be angry. */
export const stern = (expression: Expression): Expression => ({
  ...expression,
  leftBrowOuter: expression.leftBrowOuter - 2,
  rightBrowOuter: expression.rightBrowOuter - 2,
  leftBrowMiddle: expression.leftBrowMiddle + 3,
  rightBrowMiddle: expression.rightBrowMiddle + 3,
  leftBrowInner: expression.leftBrowInner + 4,
  rightBrowInner: expression.rightBrowInner + 4,
  irisSize: 0.84,
  eyeSlant: 2,
  eyeUpper: Math.max(expression.eyeUpper, -18),
  eyeCorner:
    expression.eyeCorner - 3 * Math.min(1, (expression.eyeLower - expression.eyeUpper) / 54),
  eyeLower: Math.min(expression.eyeLower, 25),
  ...softened(expression)
})
