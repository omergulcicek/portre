import { expect, it } from "vitest"

import {
  BUBBLE_TIME,
  BUBBLE_TOP,
  bubbleRadius,
  bubbleSize
} from "@/features/portraits/helpers/bubble"

it("grows fast at first, then slower, and stops at its largest", () => {
  const sizes = [0, 0.25, 0.5, 0.75, 1].map((share) => bubbleSize(share * BUBBLE_TIME))
  const steps = sizes.slice(1).map((size, index) => size - (sizes[index] ?? 0))

  expect(sizes[0]).toBe(0)
  expect(sizes.at(-1)).toBe(1)
  expect(steps).toEqual([...steps].sort((a, b) => b - a))
  expect(bubbleSize(BUBBLE_TIME * 2)).toBe(1)
})

it("stays below the eyes and inside the square, even at its largest", () => {
  expect(BUBBLE_TOP).toBeGreaterThan(232)
  expect(BUBBLE_TOP + 2 * bubbleRadius(1)).toBeLessThan(365)
})
