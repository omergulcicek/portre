import { TrickBall } from "@/features/portraits/components/TrickBall"
import { footAt, zoomFor } from "@/features/portraits/helpers/pose"
import { arc, between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Point, Pose, Trick, TrickBody } from "@/features/portraits/types/trick.types"

const RADIUS = 29

type Touch = { at: number; by: "right" | "left" | "rightKnee" | "leftKnee" | "head" }

const TOUCHES: readonly Touch[] = [
  { at: 850, by: "left" },
  { at: 1330, by: "right" },
  { at: 1830, by: "leftKnee" },
  { at: 2290, by: "rightKnee" },
  { at: 2830, by: "head" },
  { at: 3230, by: "head" },
  { at: 3990, by: "left" }
]
const GONE = 4500

/**
 * Bounces that take longer go higher, like real ones, and so do the ones of a taller character. The
 * shoulders tell how tall it is, whatever is on its head.
 */
const rise = (time: number, { shoulder }: TrickBody) => (time / 1000) ** 2 * 1.35 * shoulder.y

function pose(time: number): Partial<Pose> {
  const hit = (by: Touch["by"]) =>
    TOUCHES.filter((touch) => touch.by === by).reduce(
      (most, { at }) => Math.max(most, bump(time, at, 210, 240)),
      0
    )
  const [right, left, rightKnee, leftKnee, head] = [
    hit("right"),
    hit("left"),
    hit("rightKnee"),
    hit("leftKnee"),
    hit("head")
  ]
  const last = bump(time, 3990, 260, 300)
  const balance = valueAt(
    [
      [300, 0],
      [700, 1],
      [4100, 1],
      [4600, 0]
    ],
    time
  )
  return {
    legRight: 24 * right + 20 * rightKnee,
    legLeft: 24 * left + 20 * leftKnee + 22 * last,
    liftRight: 0.16 * right + 0.52 * rightKnee,
    liftLeft: 0.16 * left + 0.52 * leftKnee,
    armLeft: 38 * balance + 26 * (right + rightKnee) + 20 * head,
    armRight: 38 * balance + 26 * (left + leftKnee) + 20 * head,
    turn: -3 * (right + rightKnee) + 3 * (left + leftKnee) + 4 * last,
    pivot: 0,
    x: -5 * (right + rightKnee) + 5 * (left + leftKnee),
    stretch: 1 + 0.025 * head - 0.025 * Math.max(bump(time, 2650, 140), bump(time, 3050, 120)),
    headUp: 5 * head
  }
}

function touchAt({ at, by }: Touch, body: TrickBody): Point {
  if (by === "head") return { x: 0, y: body.height + RADIUS + 6 }
  const side = by === "right" || by === "rightKnee" ? "right" : "left"
  const foot = footAt(pose(at), body, side)
  // A knee is where the leg is shortened to, so the ball lands a little above the shoe.
  return { x: foot.x, y: foot.y + RADIUS + (by === side ? 2 : 14) }
}

function ball(time: number, body: TrickBody) {
  const first = TOUCHES[0]
  const last = TOUCHES.at(-1)
  if (!first || !last) return { x: 0, y: 0, opacity: 0 }
  if (time < first.at) {
    // It rolls in along the ground, away from the corner with the button, and hops onto the foot.
    const to = touchAt(first, body)
    const progress = between(time, 0, first.at)
    const x = -300 + (to.x + 300) * progress
    const hop = between(time, first.at - 260, first.at)
    return {
      x,
      y: RADIUS + (to.y - RADIUS) * hop + 26 * arc(hop),
      turn: (x / RADIUS) * 57,
      opacity: between(time, 0, 160)
    }
  }
  if (time >= last.at) {
    // One long pass over the edge.
    const from = touchAt(last, body)
    const progress = between(time, last.at, GONE)
    return {
      x: from.x - 330 * progress,
      y: from.y + 330 * progress - 60 * progress ** 2,
      turn: -400 * progress,
      width: 1 - 0.3 * progress,
      stretch: 1 - 0.3 * progress,
      opacity: 1 - between(progress, 0.45, 0.85)
    }
  }
  const next = TOUCHES.findIndex(({ at }) => at > time)
  const [before = first, after = last] = [TOUCHES[next - 1], TOUCHES[next]]
  const [from, to] = [touchAt(before, body), touchAt(after, body)]
  const progress = between(time, before.at, after.at)
  return {
    x: from.x + (to.x - from.x) * progress,
    y: from.y + (to.y - from.y) * progress + rise(after.at - before.at, body) * arc(progress),
    turn: time * 0.35
  }
}

/** Keeps a ball in the air with the feet, the knees and the head, and passes it away. */
export const keepUps = {
  duration: 4900,
  frame: (time, body) => ({
    ...pose(time),
    zoom: 1 - (1 - zoomFor(body.height + 125)) * during(time, 2200, 4300, 500),
    props: { ball: ball(time, body) }
  }),
  beats: () => [
    { at: 0, expression: "curious", look: "down" },
    { at: 850, expression: "smile", look: "down" },
    { at: 2350, expression: "surprised", look: "up" },
    { at: 3300, expression: "smile", look: "down" },
    { at: 4050, expression: "happy" }
  ],
  front: () => <TrickBall />
} satisfies Trick
