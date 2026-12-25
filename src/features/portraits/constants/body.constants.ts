import { INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/**
 * The body is drawn in the units of the Arasta repo (bodies.ts there), with the feet at 0,0. This many
 * units of the 400 grid are one of them, so the shoulders fit the head.
 */
export const BODY_SCALE = 5.8

/** The shoulders, right under the chin of every face. */
export const SHOULDER_LINE = 281

/** How high the shoulders are above the ground. */
export const SHOULDERS: Record<Portrait["height"], number> = {
  short: 39.5,
  medium: 47.5,
  tall: 55.5
}

/** Half of the width of the body. */
export const HALF_WIDTHS: Record<Portrait["build"], number> = { slim: 8.5, average: 11, broad: 15 }

/** Where the tallest one stands on the 400 grid. The others stand there too, so their heads are lower. */
export const GROUND = SHOULDER_LINE + SHOULDERS.tall * BODY_SCALE

/** One unit of the 400 grid on a street of Arasta: even the tallest hat fits through a door of 84. */
export const STREET_SCALE = 1 / 7

export const BODY_LINE = {
  stroke: INK,
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const

/** The id of the character while it does a trick. Only one on a page does. */
export const TRICK_CHARACTER = "trick-character"
/** The shape of the background behind it, as a clip for what has to stay inside. */
export const TRICK_GROUND = "trick-ground"
