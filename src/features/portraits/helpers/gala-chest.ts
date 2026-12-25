import {
  BODY_SCALE,
  HALF_WIDTHS,
  SHOULDER_LINE,
  SHOULDERS
} from "@/features/portraits/constants/body.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The bare shoulders with their line, the dress, the left half of the shawl, and the necklace. */
type GalaShapes = Record<
  "skin" | "line" | "bodice" | "shawl" | "fold" | "dots" | "stones" | "crystals",
  string
>

const dot = (x: number, y: number, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

/** Two rows that hang from the neck: beads, and drops below them. Every second one is a crystal. */
function necklace(top: number, size: number, second: boolean) {
  return Array.from({ length: 9 }, (_, index) => (index - 4) / 4)
    .map((x, index) => {
      const isBead = (index % 2 === 0) === second
      const drop = `M${(200 + 34 * size * x).toFixed(1)} ${(top + (24 - 20 * x * x) * size).toFixed(1)}l6 9q0 8 -6 8t-6 -8Z`
      const bead = dot(200 + 32 * size * x, top + (14 - 18 * x * x) * size, 5.5)
      return isBead ? bead : drop
    })
    .join("")
}

export const GALA_BUST: GalaShapes = {
  skin: "M171.5 290L171.5 312L164 316L108 334L120 420L280 420L292 334L236 316L228.5 312L228.5 290Z",
  line: "M164 316C146 320 126 326 108 334M236 316C254 320 274 326 292 334",
  bodice: "M132 358C158 344 184 346 200 353C216 346 242 344 268 358L276 424L124 424Z",
  shawl: "M58 424C54 374 68 336 100 314C114 336 140 362 180 398L180 424Z",
  fold: "M100 331C112 348 130 366 154 386",
  dots: dot(86, 346, 8) + dot(108, 369, 9) + dot(76, 374, 8),
  stones: necklace(310, 1, true),
  crystals: necklace(310, 1, false)
}

/** The same shapes on a full body, with the same commands, so that one can turn into the other. */
export function galaOnBody({ height, build }: Pick<Portrait, "height" | "build">): GalaShapes {
  const half = HALF_WIDTHS[build]
  const hip = SHOULDERS[height] / 2
  const at = (x: number, down: number) =>
    `${(200 + x * BODY_SCALE).toFixed(1)} ${(SHOULDER_LINE + down * BODY_SCALE).toFixed(1)}`
  const spot = (x: number, down: number, r: number) =>
    dot(200 + x * BODY_SCALE, SHOULDER_LINE + down * BODY_SCALE, r)

  return {
    skin: `M${at(-4.9, -1)}L${at(-4.9, 0)}L${at(-5.5, 0)}L${at(1 - half, 0)}L${at(1 - half, 14)}L${at(half - 1, 14)}L${at(half - 1, 0)}L${at(5.5, 0)}L${at(4.9, 0)}L${at(4.9, -1)}Z`,
    line: `M${at(-5.5, 0)}C${at(-6.5, 0)} ${at(-7.5, 0)} ${at(1 - half, 0.2)}M${at(5.5, 0)}C${at(6.5, 0)} ${at(7.5, 0)} ${at(half - 1, 0.2)}`,
    bodice: `M${at(1.4 - half, 11)}C${at(-6, 8.6)} ${at(-2.4, 8.8)} ${at(0, 10.2)}C${at(2.4, 8.8)} ${at(6, 8.6)} ${at(half - 1.4, 11)}L${at(half - 0.8, hip - 1)}L${at(0.8 - half, hip - 1)}Z`,
    shawl: `M${at(-half - 3.6, 12)}C${at(-half - 4.4, 6)} ${at(-half - 3.4, 1)} ${at(0.8 - half, -1.6)}C${at(3 - half, 4)} ${at(-5.4, 9)} ${at(-1.6, 15)}L${at(-3.4, 18.4)}Z`,
    fold: `M${at(0.6 - half, 1.8)}C${at(2.4 - half, 6)} ${at(-6, 10.4)} ${at(-4, 13.4)}`,
    dots: spot(-half - 1.4, 4.6, 6) + spot(1 - half, 8.4, 6.5) + spot(-half - 1.6, 9.4, 6),
    stones: necklace(286, 0.84, true),
    crystals: necklace(286, 0.84, false)
  }
}
