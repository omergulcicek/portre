import { expect, it } from "vitest"

import { HOP_DURATION, hopFrames } from "@/features/portraits/helpers/hop"

function movement(side: number, part: string) {
  return (hopFrames(side)[part] ?? []).map(({ transform }) => {
    const [, up] = /translateY\((.+?)px\)/.exec(String(transform)) ?? []
    const [, angle] = /rotate\((.+?)deg\)/.exec(String(transform)) ?? []
    return { up: -Number(up), angle: Number(angle ?? 0) }
  })
}

it("starts and ends at rest, in every part", () => {
  for (const part of Object.keys(hopFrames(1))) {
    const frames = movement(1, part)
    for (const { up, angle } of [frames[0], frames.at(-1)].filter((frame) => frame !== undefined)) {
      expect(Math.abs(up)).toBe(0)
      expect(Math.abs(angle)).toBe(0)
    }
  }
})

it("crouches first, and is at the top when the face has changed", () => {
  const heights = movement(0, "portrait-character").map(({ up }) => up)
  const top = heights.indexOf(Math.max(...heights))
  const time = (top / (heights.length - 1)) * HOP_DURATION

  expect(Math.min(...heights.slice(0, top))).toBeLessThan(-1)
  expect(time).toBeGreaterThan(250)
  expect(time).toBeLessThan(380)
})

it("leans the head towards the click, and not at all in the middle", () => {
  const widest = (side: number) =>
    movement(side, "portrait-head")
      .map(({ angle }) => angle)
      .reduce((most, angle) => (Math.abs(angle) > Math.abs(most) ? angle : most), 0)

  expect(widest(-1)).toBeLessThan(-2)
  expect(widest(1)).toBeGreaterThan(2)
  expect(Math.abs(widest(0))).toBe(0)
})

it("lets the other parts trail by a few pixels only, so nothing comes loose", () => {
  for (const part of Object.keys(hopFrames(1))) {
    if (part === "portrait-character") continue
    const trail = Math.max(...movement(1, part).map(({ up }) => Math.abs(up)))
    expect(trail).toBeGreaterThan(0.5)
    expect(trail).toBeLessThan(5)
  }
})
