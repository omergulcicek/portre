import {
  BODY_SCALE,
  GROUND,
  HALF_WIDTHS,
  SHOULDER_LINE,
  SHOULDERS
} from "@/features/portraits/constants/body.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

export type BodySize = ReturnType<typeof bodySize>

/** The measures of a body that stands on 0,0. Everything above the ground is negative. */
export function bodySize({ height, build }: Pick<Portrait, "height" | "build">) {
  const shoulder = -SHOULDERS[height]
  const hip = shoulder / 2
  const half = HALF_WIDTHS[build]
  return {
    half,
    shoulder,
    hip,
    /** The right shoulder joint, and how far down the hand is from there. */
    arm: { x: half - 2, y: shoulder + 5, length: (hip - shoulder) * 0.85 }
  }
}

/** The feet of the character on the 400 grid, before it is moved down to the ground. */
export const feetLine = (height: Portrait["height"]) =>
  SHOULDER_LINE + SHOULDERS[height] * BODY_SCALE

/** How far down a character moves to stand on the ground. */
export const dropToGround = (height: Portrait["height"]) => GROUND - feetLine(height)
