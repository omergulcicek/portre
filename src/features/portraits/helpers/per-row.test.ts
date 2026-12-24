import { expect, it } from "vitest"

import { perRow } from "@/features/portraits/helpers/per-row"

const rowsOf = (count: number, most: number) => {
  const size = perRow(count, most)
  return Array.from({ length: Math.ceil(count / size) }, (_, row) =>
    Math.min(size, count - row * size)
  )
}

it("splits into even rows", () => {
  expect(rowsOf(9, 6)).toEqual([5, 4])
  expect(rowsOf(10, 6)).toEqual([5, 5])
  expect(rowsOf(11, 5)).toEqual([4, 4, 3])
})

it.each([5, 6])("leaves nobody alone in a row of at most %i, up to twelve", (most) => {
  for (let count = 2; count <= 12; count++) {
    const rows = rowsOf(count, most)
    expect(Math.max(...rows)).toBeLessThanOrEqual(most)
    expect(Math.min(...rows)).toBeGreaterThan(1)
  }
})
