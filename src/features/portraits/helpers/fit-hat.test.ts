import { describe, expect, it } from "vitest"

import { HAT_LINE } from "@/features/portraits/constants/hat-fit.constants"
import { fitHat } from "@/features/portraits/helpers/fit-hat"

const widthOf = (path: string) => {
  const xs = [...path.matchAll(/(-?[\d.]+) -?[\d.]+/g)].map((pair) => Number(pair[1]))
  return Math.max(...xs) - Math.min(...xs)
}

describe("fitHat", () => {
  it("keeps the middle of the hat edge where it is", () => {
    const point = `M200 ${HAT_LINE}`

    expect(fitHat(point, "skull")).toBe(point)
    expect(fitHat(point, "full")).toBe(point)
  })

  it("gets wider with the volume of the hair", () => {
    const edge = `M100 ${HAT_LINE}L300 ${HAT_LINE}`
    const widths = (["skull", "regular", "full"] as const).map((fit) => widthOf(fitHat(edge, fit)))

    expect(widths).toEqual([...widths].sort((a, b) => a - b))
    expect(new Set(widths).size).toBe(3)
  })
})
