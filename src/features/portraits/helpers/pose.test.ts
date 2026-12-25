import { describe, expect, it } from "vitest"

import { TRICKS } from "@/features/portraits/constants/tricks.constants"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import {
  AT_REST,
  footAt,
  fullPose,
  poseStyles,
  settle,
  trickBody
} from "@/features/portraits/helpers/pose"

const BODIES = (["short", "medium", "tall"] as const).flatMap((height) =>
  (["trousers", "wideLeg", "skirt", "longSkirt"] as const).map((bottoms) =>
    trickBody({ ...DEFAULT_PORTRAIT, height, bottoms }, 60)
  )
)

it("keeps a foot on the ground when the legs bend and spread", () => {
  for (const body of BODIES) {
    const bent = { liftLeft: 0.4, liftRight: 0.4, legLeft: 12, legRight: 12 }
    const high = footAt({}, body, "left").y
    expect(Math.abs(footAt(bent, body, "left").y - high)).toBeLessThan(30)
  }
})

it("shows a raised arm in front of the hair, and only that one", () => {
  for (const body of BODIES) {
    const styles = poseStyles({ ...AT_REST, armRight: 24 }, body)
    expect(styles["portrait-raised-right"]?.opacity).toBe("1")
    expect(styles["portrait-raised-left"]?.opacity).toBe("0")
  }
})

it("goes back to rest and lets go of what it held", () => {
  const from = { turn: 20, up: 50, props: { ball: { x: 1, y: 2 } } }
  expect(settle(from, 0.5).turn).toBeCloseTo(10)
  const end = settle(from, 1)
  expect(end).toMatchObject({ turn: 0, up: 0, props: { ball: { opacity: 0 } } })
})

describe.each(Object.entries(TRICKS))("%s", (_, trick) => {
  it("takes a few seconds, and starts and ends at rest", () => {
    expect(trick.duration).toBeGreaterThanOrEqual(3000)
    expect(trick.duration).toBeLessThanOrEqual(5000)
    for (const body of BODIES) {
      const rest = poseStyles(AT_REST, body)
      for (const time of [0, trick.duration]) {
        const pose = fullPose(trick.frame(time, body))
        for (const [part, styles] of Object.entries(poseStyles(pose, body))) {
          const [x = 0, y = 0] = styles.translate.split(" ").map(parseFloat)
          expect(Math.hypot(x, y), part).toBeLessThan(2)
          expect(Math.abs(Math.sin((parseFloat(styles.rotate) * Math.PI) / 180))).toBeLessThan(0.03)
          expect(parseFloat(styles.scale)).toBeCloseTo(parseFloat(rest[part]?.scale ?? "1"), 1)
        }
      }
    }
  })

  it("stays in the middle of the stage", () => {
    for (const body of BODIES) {
      for (let time = 0; time <= trick.duration; time += 20) {
        expect(Math.abs(fullPose(trick.frame(time, body)).x), `x at ${time}`).toBeLessThan(60)
      }
    }
  })

  it("never jumps from one frame to the next", () => {
    for (const body of BODIES) {
      let before = fullPose(trick.frame(0, body))
      for (let time = 10; time <= trick.duration; time += 10) {
        const now = fullPose(trick.frame(time, body))
        expect(Math.abs(now.x - before.x), `x at ${time}`).toBeLessThan(12)
        expect(Math.abs(now.up - before.up), `up at ${time}`).toBeLessThan(12)
        expect(Math.abs(now.turn - before.turn), `turn at ${time}`).toBeLessThan(12)
        expect(Math.abs(now.armLeft - before.armLeft), `arm at ${time}`).toBeLessThan(16)
        expect(Math.abs(now.armRight - before.armRight), `arm at ${time}`).toBeLessThan(16)
        before = now
      }
    }
  })
})

it("bounces the ball higher for a taller character", () => {
  const above = (height: "short" | "medium" | "tall") => {
    const body = trickBody({ ...DEFAULT_PORTRAIT, height }, 60)
    const ball = TRICKS.ball.frame(3500, body).props?.ball
    return (ball?.y ?? 0) - body.height
  }
  expect(above("short")).toBeLessThan(above("medium"))
  expect(above("medium")).toBeLessThan(above("tall"))
})
