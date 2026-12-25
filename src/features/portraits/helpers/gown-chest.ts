import {
  BODY_SCALE,
  HALF_WIDTHS,
  SHOULDER_LINE,
  SHOULDERS
} from "@/features/portraits/constants/body.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The golden border, the skin in it, the line around that, and the folds of the veil. */
type GownShapes = Record<"trim" | "skin" | "edge" | "fold", string>

export const GOWN_BUST: GownShapes = {
  trim: "M147 320C151 368 169 389 200 389C231 389 249 368 253 320L236 316L164 316Z",
  skin: "M171.5 290L171.5 316L160 318C163 358 177 375 200 375C223 375 237 358 240 318L228.5 316L228.5 290Z",
  edge: "M168 308L168 315L160 318C163 358 177 375 200 375C223 375 237 358 240 318L232 315L232 308",
  fold: "M268 326C300 346 296 384 252 420"
}

/** The same shapes on a full body, with the same commands, so that one can turn into the other. */
export function gownOnBody({ height, build }: Pick<Portrait, "height" | "build">): GownShapes {
  const half = HALF_WIDTHS[build]
  const hip = SHOULDERS[height] / 2
  const at = (x: number, down: number) =>
    `${(200 + x * BODY_SCALE).toFixed(1)} ${(SHOULDER_LINE + down * BODY_SCALE).toFixed(1)}`
  const inner = `C${at(-5.4, 6.6)} ${at(-3, 9)} ${at(0, 9)}C${at(3, 9)} ${at(5.4, 6.6)} ${at(5.8, 0)}`

  return {
    trim: `M${at(-7.6, 0)}C${at(-7.2, 8)} ${at(-4, 11)} ${at(0, 11)}C${at(4, 11)} ${at(7.2, 8)} ${at(7.6, 0)}L${at(5, 0)}L${at(-5, 0)}Z`,
    skin: `M${at(-4.9, -1)}L${at(-4.9, 0)}L${at(-5.8, 0)}${inner}L${at(4.9, 0)}L${at(4.9, -1)}Z`,
    edge: `M${at(-5.8, 0)}L${at(-5.8, 0)}L${at(-5.8, 0)}${inner}L${at(5.8, 0)}L${at(5.8, 0)}`,
    fold: `M${at(half - 3, 1.5)}C${at(half - 1, 9)} ${at(half - 6, 16)} ${at(3 - half, hip - 2)}`
  }
}
