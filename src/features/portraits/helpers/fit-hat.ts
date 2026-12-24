import { HAT_LINE, HAT_SCALES } from "@/features/portraits/constants/hat-fit.constants"
import type { HatFit } from "@/features/portraits/types/portrait.types"

/**
 * Moves the points of a path to the size of a head, so the outline keeps its thickness, which it
 * would not under a transform. The path may only hold absolute "x y" pairs: no H, V or A.
 */
export function fitHat(path: string, fit: HatFit) {
  const { width, height } = HAT_SCALES[fit]
  const round = (value: number) => Math.round(value * 10) / 10

  return path.replace(
    /(-?[\d.]+) (-?[\d.]+)/g,
    (_, x: string, y: string) =>
      `${round(200 + (Number(x) - 200) * width)} ${round(HAT_LINE + (Number(y) - HAT_LINE) * height)}`
  )
}
