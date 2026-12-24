import { expect, it } from "vitest"

import { beadsOn, drape } from "@/features/portraits/helpers/drape"

const FALL = { width: 32, top: 300, bottom: 346, pull: 0 }

it("starts and ends at the neck, with its lowest point in the middle", () => {
  expect(drape(FALL)).toMatch(/^M168 300C.* 200 346C.* 232 300$/)
})

it("puts beads next to each other, the largest in the middle", () => {
  const beads = beadsOn(FALL, 3.6, 6)
  const middle = beads.find(({ x }) => x === 200)

  expect(middle).toEqual({ x: 200, y: 346, r: 6 })
  expect(beads.length % 2).toBe(1)
  expect(Math.max(...beads.map(({ r }) => r))).toBe(6)
  expect(Math.min(...beads.map(({ r }) => r))).toBeLessThan(5)
})
