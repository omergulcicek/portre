import { expect, it } from "vitest"

import { BODY_SCALE } from "@/features/portraits/constants/body.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import { pickFrame } from "@/features/portraits/helpers/pick-frame"

it.each(["short", "medium", "tall"] as const)(
  "shows the clothes of a %s character down to the hem, without the legs",
  (height) => {
    const frame = pickFrame("waist", true, height)
    const { hip } = bodySize({ height, build: "average" })
    const hem = feetLine(height) + hip * BODY_SCALE
    const edge = frame.viewY + frame.viewHeight

    expect(edge).toBeLessThan(hem)
    expect(edge).toBeGreaterThan(hem - 10)
    expect(frame.viewWidth).toBeGreaterThan(pickFrame("open", false, height).viewWidth)
  }
)
