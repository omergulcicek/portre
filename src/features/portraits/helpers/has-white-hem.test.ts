import { expect, it } from "vitest"

import { hasWhiteHem } from "@/features/portraits/helpers/has-white-hem"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"

it("is only for something white at the lower edge", () => {
  const wearing = (portrait: Partial<typeof DEFAULT_PORTRAIT>) =>
    hasWhiteHem({ ...DEFAULT_PORTRAIT, headwear: "none", clothes: "tee", ...portrait })

  expect(wearing({ clothesColor: "white" })).toBe(true)
  expect(wearing({ clothesColor: "navy" })).toBe(false)
  // The shirt under them is white, whatever their own color is.
  expect(wearing({ clothesColor: "navy", clothes: "overalls" })).toBe(true)
  // The jacket of a suit closes over its shirt.
  expect(wearing({ clothesColor: "navy", clothes: "suit" })).toBe(false)
  expect(wearing({ clothesColor: "white", clothes: "suit" })).toBe(true)
  // The hood brings its own top.
  expect(wearing({ clothesColor: "white", headwear: "hood", headwearColor: "pink" })).toBe(false)
})
