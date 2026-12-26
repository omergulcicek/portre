import {
  BODY_SCALE,
  HALF_WIDTHS,
  SHOULDER_LINE,
  SHOULDERS
} from "@/features/portraits/constants/body.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The high collar and the necklace on it, and the left half of the jacket. */
type StageShapes = Record<
  | "collar"
  | "ribs"
  | "front"
  | "sequins"
  | "yoke"
  | "blue"
  | "green"
  | "crystal"
  | "lapel"
  | "beads"
  | "drops"
  | "flowers",
  string
>

const dot = (x: number, y: number, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

/** Crystal beads around the collar, with golden flowers and drops in the middle. */
function necklace(top: number, size: number) {
  const beads = Array.from({ length: 9 }, (_, index) => (index - 4) / 4).map((x) =>
    dot(200 + 37 * size * x, top + (17 - 17 * x * x) * size, 4.6)
  )
  const hanging = [-15, 0, 15].map((x) => ({
    x: 200 + x * size,
    y: top + (x === 0 ? 26 : 22) * size
  }))
  return {
    beads: beads.join(""),
    flowers: hanging.map(({ x, y }) => dot(x, y, 6)).join(""),
    drops: hanging
      .map(({ x, y }) => `M${x.toFixed(1)} ${(y + 4).toFixed(1)}l5 9q0 7 -5 7t-5 -7Z`)
      .join("")
  }
}

export const STAGE_BUST: StageShapes = {
  collar: "M166 292C176 312 224 312 234 292L240 326C226 344 174 344 160 326Z",
  ribs: "M180 318L179 328M200 321L200 332M220 318L221 328",
  front: "M160 316C138 322 116 329 100 340L104 424L199 424L199 410Z",
  sequins: "M116 384L116 424M133 378L133 402M150 394L150 424M168 408L168 424",
  yoke: "M152 312C124 316 92 328 74 350L90 372C108 356 130 350 152 350Z",
  blue: dot(96, 347, 7.5),
  green: dot(119, 338, 5.5),
  crystal: dot(112, 354, 4),
  lapel: "M160 306L199 412L136 372L148 356L124 346C130 324 142 311 160 306Z",
  ...necklace(324, 1)
}

/** The same shapes on a full body, with the same commands, so that one can turn into the other. */
export function stageOnBody({ height, build }: Pick<Portrait, "height" | "build">): StageShapes {
  const half = HALF_WIDTHS[build]
  const hip = SHOULDERS[height] / 2
  const point = (x: number, down: number) => ({
    x: 200 + x * BODY_SCALE,
    y: SHOULDER_LINE + down * BODY_SCALE
  })
  const at = (x: number, down: number) => {
    const { x: left, y } = point(x, down)
    return `${left.toFixed(1)} ${y.toFixed(1)}`
  }
  const spot = (x: number, down: number, r: number) => {
    const { x: left, y } = point(x, down)
    return dot(left, y, r)
  }

  return {
    collar: `M${at(-5.4, -3)}C${at(-3, 0)} ${at(3, 0)} ${at(5.4, -3)}L${at(6, 1.6)}C${at(3.6, 4.4)} ${at(-3.6, 4.4)} ${at(-6, 1.6)}Z`,
    ribs: `M${at(-3, 0.8)}L${at(-3.1, 2)}M${at(0, 1.2)}L${at(0, 2.5)}M${at(3, 0.8)}L${at(3.1, 2)}`,
    front: `M${at(-5, 0)}C${at(-7, 0)} ${at(1 - half, 0)} ${at(0.4 - half, 5)}L${at(0.4 - half, hip)}L${at(-0.2, hip)}L${at(-0.2, 14)}Z`,
    sequins: `M${at(2.8 - half, 11)}L${at(2.8 - half, hip - 2)}M${at(5 - half, 13)}L${at(5 - half, hip - 5)}M${at(-4.6, 15)}L${at(-4.6, hip - 2)}M${at(-2.2, 17)}L${at(-2.2, hip - 4)}`,
    yoke: `M${at(-6, -0.6)}C${at(-8, -0.8)} ${at(-half, -1)} ${at(-half - 3.6, 2.4)}L${at(-half - 2.6, 6)}C${at(-half, 5)} ${at(-8, 5.4)} ${at(-6.4, 5.4)}Z`,
    blue: spot(-half - 0.6, 2.4, 6),
    green: spot(2.4 - half, 1.4, 4.6),
    crystal: spot(1.4 - half, 3.8, 3.4),
    lapel: `M${at(-5.4, -0.6)}L${at(-0.2, 14.4)}L${at(-7.6, 9)}L${at(-6.2, 7)}L${at(-9, 5.6)}C${at(-8.4, 2.4)} ${at(-7.4, 0.4)} ${at(-5.4, -0.6)}Z`,
    ...necklace(SHOULDER_LINE + 1.4 * BODY_SCALE, 0.86)
  }
}
