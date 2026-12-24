import { expect, it } from "vitest"

import { AT_REST, isAtRest, push, swingOn } from "@/features/portraits/helpers/swing"
import type { Swing } from "@/features/portraits/helpers/swing"

const FRAME = 1 / 60

function run(start: Swing, seconds: number, everyFrame = (swing: Swing) => swing) {
  const angles: number[] = []
  let swing = start
  for (let time = 0; time < seconds; time += FRAME) {
    swing = swingOn(everyFrame(swing), FRAME, 1.9)
    angles.push(swing.angle)
  }
  return { swing, angles }
}

it("swings to both sides and hangs still again after about a second", () => {
  const { swing, angles } = run(push(AT_REST), 1.4)

  expect(Math.max(...angles)).toBeGreaterThan(8)
  expect(Math.min(...angles)).toBeLessThan(-2)
  expect(Math.max(...angles.slice(60).map(Math.abs))).toBeLessThan(1)
  expect(isAtRest(swing)).toBe(true)
})

it("goes on from where it is when it is pushed again, and stays on the ear", () => {
  const halfway = run(push(AT_REST), 0.2).swing
  expect(push(halfway).angle).toBe(halfway.angle)
  expect(Math.sign(push(halfway).speed)).toBe(Math.sign(halfway.speed))

  const { angles } = run(AT_REST, 3, push)
  expect(Math.max(...angles.map(Math.abs))).toBeLessThan(25)
})

it("stays behind the head at first, and keeps its direction once it moves", () => {
  expect(push(AT_REST, -1).speed).toBeLessThan(0)
  expect(push(AT_REST, 1).speed).toBeGreaterThan(0)
  expect(push({ angle: 0, speed: 50 }, -1).speed).toBeGreaterThan(50)
})

it("keeps swinging while the head is dizzy", () => {
  let swing = AT_REST
  let widest = 0
  for (let time = 0; time < 3; time += FRAME) {
    swing = swingOn(swing, FRAME, 1.9, time)
    if (time > 1.5) widest = Math.max(widest, Math.abs(swing.angle))
  }
  expect(widest).toBeGreaterThan(4)
  expect(widest).toBeLessThan(20)
})
