import { expect, it } from "vitest"

import { nightStrokes } from "@/features/portraits/helpers/night-strokes"

const OPTIONS = { parts: 4, colors: ["blue", "navy"], embers: ["orange"] }

/** How far the strokes of a part are from the face. */
const distances = (part: { d: string }[] = []) =>
  part.flatMap(({ d }) =>
    [...d.matchAll(/M(\S+) ([^l]+)l/g)].map(([, x, y]) => Math.hypot(Number(x), Number(y)))
  )

it("comes from the edge to the head and leaves the face free, the same way every time", () => {
  const night = nightStrokes(OPTIONS)

  expect(night).toHaveLength(4)
  expect(Math.min(...distances(night.flat()))).toBeGreaterThan(75)
  expect(Math.min(...distances(night[0]))).toBeGreaterThan(Math.max(...distances(night[3])))
  expect(night.flat().some(({ color }) => color === "orange")).toBe(true)
  expect(nightStrokes(OPTIONS)).toEqual(night)
})
