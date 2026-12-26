import { TrickProp } from "@/features/portraits/components/TrickProp"
import { EXPRESSIONS } from "@/features/portraits/constants/expressions.constants"
import { INK } from "@/features/portraits/constants/palette.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { between, during, valueAt } from "@/features/portraits/helpers/track"
import { GLIDE_TIME } from "@/features/portraits/hooks/use-expression"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { Beat, PropPose, Trick } from "@/features/portraits/types/trick.types"

/** The eyes narrow, close slowly twice, and open wide at the end. */
const BEATS = [
  { at: 0, expression: "calm" },
  { at: 600, expression: "languid", look: "aside" },
  { at: 1500, expression: "languidClosed", look: "aside" },
  { at: 2150, expression: "languid", look: "aside" },
  { at: 2950, expression: "languidClosed", look: "aside" },
  { at: 3650, expression: "languid", look: "aside" },
  { at: 4150, expression: "curious" }
] satisfies readonly Beat[]

/** The face starts to glide one frame after its beat. */
const FACE_DELAY = 16

/** The curve of the upper lid at a time. It has to follow the glide in use-expression.ts, or the lashes come off the lid. */
function lidAt(time: number) {
  const index = BEATS.filter(({ at }) => at <= time).length - 1
  const now = EXPRESSIONS[BEATS[index]?.expression ?? "calm"]
  const before = EXPRESSIONS[BEATS[index - 1]?.expression ?? "calm"]
  const start = (BEATS[index]?.at ?? 0) + FACE_DELAY
  const passed = between(time, start, start + GLIDE_TIME)
  const eased = passed < 0.5 ? 4 * passed ** 3 : 1 - (2 - 2 * passed) ** 3 / 2
  const mix = (key: "eyeUpper" | "eyeCorner" | "eyeSize") =>
    before[key] + (now[key] - before[key]) * eased
  return { upper: mix("eyeUpper"), corner: mix("eyeCorner"), size: mix("eyeSize") }
}

/**
 * From the middle of the lid to its outer corner. `along` is the place on the curve of the lid.
 * The others are how far the tip is from the root, away from the nose and up, with the eye `open`,
 * `half` closed and `closed`.
 */
const LASHES = [
  { along: 0.4, open: [2, 10], half: [5, 9], closed: [3, -15] },
  { along: 0.56, open: [6, 13], half: [10, 11], closed: [8, -17] },
  { along: 0.7, open: [13, 16], half: [15, 13], closed: [14, -18] },
  { along: 0.84, open: [20, 16], half: [20, 13], closed: [20, -16] },
  { along: 0.96, open: [25, 10], half: [24, 6], closed: [23, -11] }
] as const

const LASH_LENGTH = 26
const EYES = [
  { name: "left", side: -1 },
  { name: "right", side: 1 }
] as const

const lashName = (eye: string, index: number) => `lash-${eye}-${index}`
const LASH_NAMES = EYES.flatMap(({ name }) => LASHES.map((_, index) => lashName(name, index)))

/** The root is at 0,0, and the tip curls away from the way it points. */
const LASH: readonly Shape[] = [
  { d: "M-2.4 1Q2 -13 -5 -26Q6 -14 2.4 1Z", fill: INK, strokeWidth: 1.8 }
]

const HEARTS = ["lash-heart-1", "lash-heart-2"]
const HEART: readonly Shape[] = [
  { d: "M0 15C-24 0 -18 -17 -7 -15Q-2 -14 0 -8Q2 -14 7 -15C18 -17 24 0 0 15Z", fill: "#e0574d" }
]

function lashes(time: number): Record<string, PropPose> {
  const { upper, corner, size } = lidAt(time)
  const { eyeUpper: closedAt } = EXPRESSIONS.languidClosed
  const { eyeUpper: openAt } = EXPRESSIONS.calm
  const halfAt = EXPRESSIONS.languid.eyeUpper
  const grown = during(time, 150, 5450, 650)
  return Object.fromEntries(
    EYES.flatMap(({ name, side }) =>
      LASHES.map((lash, index): [string, PropPose] => {
        const t = lash.along
        const middle = 3 * t * (1 - t)
        const x = 17 * (t ** 3 - (1 - t) ** 3 + middle * (2 * t - 1))
        const y = corner * (t ** 3 + (1 - t) ** 3) + upper * middle
        const tip = (axis: 0 | 1) =>
          valueAt(
            [
              [openAt, lash.open[axis]],
              [halfAt, lash.half[axis]],
              [closedAt, lash.closed[axis]]
            ],
            upper
          )
        const out = tip(0)
        const up = tip(1)
        return [
          lashName(name, index),
          {
            x: side * (34 + x * size),
            y: -97 - y * size,
            turn: (side * Math.atan2(out, up) * 180) / Math.PI,
            width: side,
            stretch: (Math.hypot(out, up) / LASH_LENGTH) * grown,
            opacity: Math.min(1, grown * 3)
          }
        ]
      })
    )
  )
}

/** They drift up next to the head, one after the other. */
function hearts(time: number, shoulders: number): Record<string, PropPose> {
  return Object.fromEntries(
    HEARTS.map((name, index) => {
      const from = 4250 + index * 280
      const progress = between(time, from, from + 1250)
      const side = index === 0 ? 1 : -1
      const size =
        (index === 0 ? 1 : 0.75) *
        valueAt(
          [
            [0, 0.3],
            [0.3, 1]
          ],
          progress
        )
      return [
        name,
        {
          x: side * (118 + 6 * Math.sin(progress * 6)),
          y: shoulders + 155 + 45 * progress,
          turn: side * 12,
          width: size,
          stretch: size,
          opacity: during(progress, 0, 1, 0.25)
        }
      ]
    })
  )
}

/** The look of the old films: a sidelong glance under heavy lids, and lashes that take their time. */
export const longLashes = {
  duration: 5900,
  frame: (time, { portrait }) => {
    const glance = during(time, 450, 4950, 900)
    const lowered = 1 - lidAt(time).upper / EXPRESSIONS.calm.eyeUpper
    return {
      headTurn: 6 * glance,
      headUp: -3 * glance - 2 * lowered * glance,
      props: { ...lashes(time), ...hearts(time, feetLine(portrait.height) - 281) }
    }
  },
  beats: () => BEATS,
  onHead: () => <TrickProp name={LASH_NAMES} shapes={LASH} />,
  front: () => <TrickProp name={HEARTS} shapes={HEART} />
} satisfies Trick
