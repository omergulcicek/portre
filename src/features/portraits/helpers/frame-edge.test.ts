import { expect, it } from "vitest"

import { FRAMES } from "@/features/portraits/constants/frames.constants"
import { mixFrames, openEdge } from "@/features/portraits/helpers/frame-edge"

it("changes width and height on their own, halfway between two frames", () => {
  const half = mixFrames(FRAMES.closed, FRAMES.popOut, 0.5)

  expect(half).toMatchObject({ width: 360, height: 313, y: 64, open: 0.5 })
  expect(mixFrames(FRAMES.closed, FRAMES.popOut, 1)).toEqual(FRAMES.popOut)
})

it("starts from the closed square, so nothing jumps when the hair comes out", () => {
  expect(openEdge(FRAMES.closed)).toBe(
    "M20 294V94A80 80 0 0 1 100 14H300A80 80 0 0 1 380 94V294H380A80 80 0 0 1 300 374H100A80 80 0 0 1 20 294Z"
  )
})
