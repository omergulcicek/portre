import { expect, it } from "vitest"

import { CLASHES, LOST_ON, NATURAL_HAIR } from "@/features/portraits/constants/harmony.constants"
import { PARTS } from "@/features/portraits/constants/parts.constants"
import { shadesOf } from "@/features/portraits/helpers/harmonize"
import { randomPortrait } from "@/features/portraits/helpers/portrait-code"

const PORTRAITS = Array.from({ length: 3000 }, () => randomPortrait())

it("shuffles colors that go together, on a background where all of them show", () => {
  for (const portrait of PORTRAITS) {
    const shades = shadesOf(portrait)
    expect(shades.filter((shade) => LOST_ON[portrait.background].includes(shade))).toEqual([])
    for (const shade of shades) {
      expect(shades.filter((other) => CLASHES[shade]?.includes(other))).toEqual([])
    }
  }
})

it("still shuffles every color", () => {
  for (const part of ["background", "clothesColor", "headwearColor", "hairColor"] as const) {
    expect(new Set(PORTRAITS.map((portrait) => portrait[part])).size).toBe(PARTS[part].length)
  }
})

it("shuffles a beard only in the colors of real hair", () => {
  for (const { beard, hairColor } of PORTRAITS) {
    if (beard !== "none") expect(NATURAL_HAIR).toContain(hairColor)
  }
})

it("shuffles a fez in red and a turban in white", () => {
  for (const { headwear, headwearColor } of PORTRAITS) {
    if (headwear === "fez") expect(headwearColor).toBe("red")
    if (headwear === "turban") expect(headwearColor).toBe("white")
  }
})
