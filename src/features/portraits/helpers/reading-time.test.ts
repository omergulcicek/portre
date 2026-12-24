import { expect, it } from "vitest"

import { readingTime } from "@/features/portraits/helpers/reading-time"

it.each([
  [5, 2000],
  [40, 3000],
  [200, 5000]
])("gives a line of %i characters %i ms", (length, time) => {
  expect(readingTime("a".repeat(length))).toBe(time)
})
