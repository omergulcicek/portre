import { BODY_SCALE } from "@/features/portraits/constants/body.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** Below the feet of everybody. */
const DEEP = 700

type Points = {
  /** The outer edge, where it ends at the bottom, and the corner of the shoulder. */
  side: number
  hip: number
  corner: number
  /** The two handles of the shoulder, and where it meets the neck. */
  handles: readonly [x: number, y: number, x: number, y: number]
  neck: readonly [x: number, y: number]
  /** The handles of the neckline. */
  dip: readonly [x: number, y: number]
  /** How much room there is below the hip, for a skirt and for what the hands hold. */
  flare: number
}

const mirror = (x: number) => 400 - x

function outline({ side, hip, corner, handles: [ax, ay, bx, by], neck, dip, flare }: Points) {
  const [nx, ny] = neck
  const up = `L${side} ${corner}C${ax} ${ay} ${bx} ${by} ${nx} ${ny}`
  const down = `C${mirror(bx)} ${by} ${mirror(ax)} ${ay} ${mirror(side)} ${corner}L${mirror(side)} ${hip}`
  const neckline = `C${dip[0]} ${dip[1]} ${mirror(dip[0])} ${dip[1]} ${mirror(nx)} ${ny}`
  return {
    /** All of it down to the hip. */
    shape: `M${side} ${hip}${up}${neckline}${down}Z`,
    /** Only the lines on both sides, without the neckline. */
    sides: `M${side} ${hip}${up}M${mirror(nx)} ${ny}${down}`,
    /** With the space below it, for the legs. */
    legs: `M${side} ${hip}${up}${neckline}${down}L${mirror(side) + flare} ${hip}V${DEEP}H${side - flare}V${hip}Z`
  }
}

/** The one of `TORSO`, with its shoulders. */
export const BUST_OUTLINE = outline({
  side: 62,
  hip: 420,
  corner: 420,
  handles: [62, 356, 98, 330],
  neck: [164, 316],
  dip: [172, 344],
  flare: 0
})

/** The one of a body with its arms down, with the same commands, so one can turn into the other. */
export function bodyOutline({ height, build }: Pick<Portrait, "height" | "build">) {
  const { half, shoulder, hip } = bodySize({ height, build })
  const x = (distance: number) => 200 - distance * BODY_SCALE
  const y = (distance: number) => feetLine(height) + distance * BODY_SCALE
  return outline({
    side: x(half + 3),
    hip: y(hip),
    corner: y(shoulder + 9),
    handles: [x(half + 2), y(shoulder + 1.5), x(half - 3), y(shoulder)],
    neck: [x(5.5), y(shoulder)],
    dip: [x(3.7), y(shoulder + 4.7)],
    flare: 150
  })
}
