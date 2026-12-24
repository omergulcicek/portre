import { expect, it } from "vitest"

import { puff } from "@/features/portraits/helpers/puff"

const FACE = "M125 180C125 124 155 92 200 92C245 92 275 124 275 180C275 236 240 293 200 293Z"

it("leaves the outline alone without air", () => {
  expect(puff(FACE, 0)).toBe(FACE)
})

it("pushes both cheeks out by the same amount, and nothing else", () => {
  expect(puff("M200 280L200 92L125 180L275 120", 1)).toBe("M200 280L200 92L125 180L275 120")

  const [, left, right] = /^M(\S+) 240L(\S+) 240$/.exec(puff("M125 240L275 240", 1)) ?? []
  expect(Number(right)).toBeGreaterThan(285)
  expect(Number(left)).toBeCloseTo(400 - Number(right))
})
