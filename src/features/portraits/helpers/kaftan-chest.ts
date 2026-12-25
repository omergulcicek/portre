import {
  BODY_SCALE,
  HALF_WIDTHS,
  SHOULDER_LINE,
  SHOULDERS
} from "@/features/portraits/constants/body.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The left half of the fur, the same for the tufts, and the two bands of the collar. */
export type KaftanShapes = Record<"fur" | "seam" | "dark" | "light" | "under" | "over", string>

export const KAFTAN_BUST: KaftanShapes = {
  fur: "M164 294C140 298 128 302 118 309C104 310 94 318 88 327C77 332 70 342 69 352C78 358 86 360 93 366C103 370 110 376 115 384C124 390 129 398 132 407L136 420H184C186 400 184 384 178 368C178 356 174 346 169 336C169 322 166 308 164 294Z",
  seam: "M142 420H178",
  dark: "M100 332L108 341M120 319L125 331M142 309L144 322M98 351L108 356M122 344L130 354M146 336L151 348M126 372L135 378M150 364L156 376M144 394L152 402M168 388L169 401",
  light:
    "M111 324L117 334M133 326L138 338M112 360L120 366M138 352L143 363M158 350L161 361M134 388L142 392M160 376L163 388",
  under: "M232 298L238 322L192 384L176 366Z",
  over: "M168 298L162 322L212 388L228 368Z"
}

type Spot = readonly [out: number, down: number]

/** The same shapes on a full body, with the same commands, so that one can turn into the other. */
export function kaftanOnBody({ height, build }: Pick<Portrait, "height" | "build">): KaftanShapes {
  const half = HALF_WIDTHS[build]
  const hip = SHOULDERS[height] / 2
  const round = (value: number) => Math.round(value * 10) / 10
  const x = (out: number) => round(200 - out * BODY_SCALE)
  // Away from the middle, and down from the shoulders.
  const at = (out: number, down: number) => `${x(out)} ${round(SHOULDER_LINE + down * BODY_SCALE)}`
  // The band along the opening is never narrower than this.
  const edge = (out: number, down: number) => at(Math.max(8.2, out), down)
  const tufts = (spots: readonly Spot[]) =>
    spots.map(([out, down]) => `M${at(out, down)}L${at(out - 0.6, down + 1.6)}`).join("")

  return {
    fur: `M${at(4.6, -1)}C${at(5.4, -1)} ${at(half - 6, -1)} ${at(half - 5, -1)}C${at(half - 2.5, -0.9)} ${at(half + 0.3, 0)} ${at(half + 1.6, 1.4)}C${at(half + 2.4, 2.6)} ${at(half + 2.9, 4.2)} ${at(half + 2.8, 6)}C${at(half + 2.6, 8)} ${at(half + 1.2, 9.2)} ${edge(half - 0.6, 9.6)}C${edge(half - 1.2, 10.6)} ${edge(half - 1.7, 12)} ${edge(half - 2, 13.4)}C${edge(half - 2.2, 15)} ${edge(half - 2.5, 16.5)} ${edge(half - 2.6, 18)}L${at(8.2, hip)}H${x(4.6)}C${at(5, hip - 3)} ${at(5.3, 17)} ${at(5.4, 14)}C${at(5.5, 11)} ${at(5.7, 8.5)} ${at(5.6, 6)}C${at(5.5, 3)} ${at(5, 1)} ${at(4.6, -1)}Z`,
    seam: `M${at(7.4, hip - 0.3)}H${x(5.4)}`,
    dark: tufts([
      [half + 1, 3.6],
      [half - 1, 1.8],
      [7.4, 1.6],
      [half + 0.4, 6.8],
      [half - 1.6, 5.2],
      [7.2, 5],
      [8, 9.6],
      [7, 11.6],
      [7.4, 14.6],
      [6.8, 17.4]
    ]),
    light: tufts([
      [half, 4.2],
      [8.6, 3.4],
      [half - 1, 8],
      [7.6, 7.4],
      [6.6, 8.6],
      [7.6, 12.6],
      [6.8, hip - 3]
    ]),
    under: `M${at(-4.4, 0)}L${at(-5.4, 3)}L${at(2, 12)}L${at(4, 9)}Z`,
    over: `M${at(4.4, 0)}L${at(5.4, 3)}L${at(-2, 12.6)}L${at(-4, 9)}Z`
  }
}
