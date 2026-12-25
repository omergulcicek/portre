import {
  BODY_SCALE,
  HALF_WIDTHS,
  SHOULDER_LINE,
  SHOULDERS
} from "@/features/portraits/constants/body.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** How the clothes of a bust become the ones of a body: a scale from the middle, and down to `y`. */
export type BodyFit = { scaleX: number; scaleY: number; y: number }

/** The clothes of a bust on the 400 grid: from the shoulders to where they end, and how wide. */
const BUST = { top: 308, bottom: 420, width: 276 }
/** What an arm adds to half of the body. */
const ARM = 3

/** The clothes of a bust end at the hip then, and their shoulders are as wide as the ones there. */
export function bodyFit({ height, build }: Pick<Portrait, "height" | "build">): BodyFit {
  const scaleX = ((HALF_WIDTHS[build] + ARM) * 2 * BODY_SCALE) / BUST.width
  const scaleY = ((SHOULDERS[height] / 2) * BODY_SCALE) / (BUST.bottom - BUST.top)
  return { scaleX, scaleY, y: SHOULDER_LINE - BUST.top * scaleY }
}
