import { TrickProp } from "@/features/portraits/components/TrickProp"
import {
  CLOTHES_COLORS,
  RANGER,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt } from "@/features/portraits/helpers/pose"
import { between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { Point, PropPose, Trick } from "@/features/portraits/types/trick.types"

/** The props fade in over the still arms and the held sword, and take their places from here to there. */
const TAKEN = 450
const GIVEN = 5650
const FADE = 150

/** The sword stands still between these. */
const UPRIGHT = 2300
const LOWER = 4650

/** The size of the held sword next to the big one, and its tilt in the hand. */
const HELD_WIDTH = 0.7
const HELD_LENGTH = 0.44
const HELD_TURN = -16

/** How far the middle of the upper hand is below the shoulders, and the other one below that. */
const GRIP_DROP = 27
const HANDS_APART = 34
const ELBOW_DROP = 76
/** The hand moves up to the guard while it lifts. */
const GRIP_SHIFT = 8

const STEEL = "#d3d8e2"
const STEEL_SHADE = "#a4aec2"
const GRIP = "#4a3a42"

const BLADE = "M-10 45L-8.3 224L0 330L8.3 224L10 45Z"

/** Points down like in the hand, which is at 0,0. The sizes belong to `HELD.sword`. */
const SWORD: readonly Shape[] = [
  { d: BLADE, fill: STEEL, strokeWidth: 7 },
  { d: "M0 45V330L8.3 224L10 45Z", fill: STEEL_SHADE, stroke: "none" },
  { d: "M-6.6 -61H6.6V32H-6.6Z", fill: GRIP, strokeWidth: 7 },
  { d: "M-10 -60A10 10 0 1 0 10 -60A10 10 0 1 0 -10 -60Z", fill: STEEL, strokeWidth: 6 },
  {
    d: "M0 58L-11.6 46L-35.6 45L-47 54L-50.5 25L-36.5 32H36.5L50.5 25L47 54L35.6 45L11.6 46Z",
    fill: STEEL,
    strokeWidth: 7
  }
]

/** Over the face it stays close to the blade, so that the stare is clear. */
const GLOW: readonly Shape[] = [
  { d: BLADE, stroke: "#dff4ff38", strokeWidth: 34 },
  { d: BLADE, stroke: "#dff4ff55", strokeWidth: 25 },
  { d: BLADE, stroke: "#ffffff99", strokeWidth: 16 }
]

/** Around what stands out above the hair. */
const HALO: readonly Shape[] = [90, 74, 58, 42, 28].map((strokeWidth) => ({
  d: BLADE,
  stroke: "#9fdcff30",
  strokeWidth
}))

/** A slanted band of light, as wide as the blade inside its line. */
const GLINT: readonly Shape[] = [
  { d: "M-7 -18L7 -30V8L-7 20Z", fill: "#ffffff", stroke: "none" },
  { d: "M-7 30L7 18V25L-7 37Z", fill: "#ffffff", stroke: "none" }
]

const TWINKLE: readonly Shape[] = [
  {
    d: "M0 -34Q4 -4 34 0Q4 4 0 34Q-4 4 -34 0Q-4 -4 0 -34Z",
    fill: "#ffffff",
    stroke: "#9fdcff",
    strokeWidth: 3
  }
]

/** From the elbow at 0,0 to the wrist, over the arm that hangs there. */
const FOREARM: readonly Shape[] = [
  { d: "M-17.4 0A17.4 17.4 0 0 1 17.4 0V56H-17.4Z", fill: RANGER.coat, stroke: "none" },
  { d: "M-17.4 0V56M17.4 0V56", strokeWidth: 7 },
  { d: "M-17.4 44H17.4V56H-17.4Z", fill: RANGER.cuff, strokeWidth: 7 }
]

const ELBOW: readonly Shape[] = [
  { d: "M17.4 0A17.4 17.4 0 0 1 -17.4 0", fill: RANGER.coat, strokeWidth: 7 }
]

/** The hand of the right side. The fingers come around the grip from the arm. */
const fist = (skin: string): readonly Shape[] => [
  {
    d: "M-11 -16H9Q19 -15 19 0Q19 15 9 16H-11Q-20 14 -19 5Q-22 0 -19 -5Q-20 -14 -11 -16Z",
    fill: skin
  },
  { d: "M-18 -5H2M-18 6H2", strokeWidth: 4.5 }
]

/** What the cloak looks like without the arm in front of it, from the hand at 0,0. */
const cloak = (color: string): readonly Shape[] => [
  { d: "M3.7 -62H17.5L34 24H7.2L3.7 -11Z", fill: color, stroke: "none" },
  { d: "M17 -66L34.6 24", strokeWidth: 7 }
]

const degrees = (radians: number) => (radians * 180) / Math.PI

/** Up slowly and with weight, a rest, and the same way back. */
const lifted = (time: number, from: number) =>
  valueAt(
    [
      [from, 0],
      [from + 250, 0.08],
      [2020, 1.03],
      [UPRIGHT, 1],
      [LOWER, 1],
      [LOWER + 170, 1.02],
      [GIVEN - 50, 0]
    ],
    time
  )

/** He raises his sword in front of himself, right between his eyes, and it shines. */
export const swordplay = {
  duration: 5900,
  frame: (time, body) => {
    const rest = handAt({}, body, "right")
    const elbow = { x: rest.x, y: body.shoulder.y - ELBOW_DROP }
    const grip = { x: 0, y: body.shoulder.y - GRIP_DROP }

    /** The hand goes around the elbow, from where it hangs to the grip. */
    const reach = (target: Point, progress: number) => {
      const across = elbow.x - target.x
      const down = elbow.y - target.y
      const hanging = elbow.y - rest.y
      const turn = Math.atan2(across, down) * progress
      const length = hanging + (Math.hypot(across, down) - hanging) * progress
      return {
        turn: degrees(turn),
        length,
        hand: { x: elbow.x - Math.sin(turn) * length, y: elbow.y - Math.cos(turn) * length }
      }
    }

    const raised = lifted(time, TAKEN)
    const joined = lifted(time, TAKEN + 300)
    const right = reach(grip, raised)
    const left = reach({ x: 0, y: grip.y - HANDS_APART }, joined)
    // The blade is heavy, so it follows the hand.
    const swing = valueAt(
      [
        [TAKEN, 0],
        [TAKEN + 300, 0.04],
        [2080, 1.025],
        [UPRIGHT, 1],
        [LOWER, 1],
        [GIVEN - 50, 0]
      ],
      time
    )
    const big = between(swing, 0.1, 1)

    const over = during(time, TAKEN - FADE, GIVEN + FADE, FADE)
    const taken = time >= TAKEN && time <= GIVEN ? 1 : 0
    const sword = {
      x: right.hand.x,
      y: right.hand.y - GRIP_SHIFT * raised,
      turn: HELD_TURN - (180 + HELD_TURN) * swing,
      width: HELD_WIDTH + (1 - HELD_WIDTH) * big,
      stretch: HELD_LENGTH + (1 - HELD_LENGTH) * big,
      opacity: over
    }

    const shine = {
      ...sword,
      opacity:
        during(time, 1900, LOWER + 250, 400) *
        (0.4 + 0.6 * (bump(time, 2900, 650) + bump(time, 4100, 650)))
    }

    const glide = between(time, UPRIGHT + 150, UPRIGHT + 1750)
    const tip = grip.y - GRIP_SHIFT + 330
    const along = 70 + 215 * glide

    const spark = 0.75 * bump(time, 4150, 400)

    const arm = (side: 1 | -1, { turn, length, hand }: typeof right, progress: number) => {
      const name = side === 1 ? "right" : "left"
      // The cuff leaves more of the hand free once that is around the grip.
      const wrist = length - 5.8 - 11 * between(progress, 0, 1)
      return {
        [`forearm-${name}`]: {
          x: side * elbow.x,
          y: elbow.y,
          turn: side * turn,
          stretch: wrist / 56,
          opacity: over
        },
        [`elbow-${name}`]: { x: side * elbow.x, y: elbow.y, opacity: taken },
        [`cloak-${name}`]: { x: side * rest.x, y: rest.y, width: side, opacity: taken },
        [`fist-${name}`]: { x: side * hand.x, y: hand.y, width: side, opacity: over }
      } satisfies Record<string, PropPose>
    }

    return {
      empty: taken,
      headUp:
        -3 *
        valueAt(
          [
            [900, 0],
            [2100, 1],
            [LOWER, 1],
            [5500, 0]
          ],
          time
        ),
      props: {
        ...arm(1, right, raised),
        ...arm(-1, left, joined),
        sword,
        glow: shine,
        halo: shine,
        glint: {
          x: grip.x,
          y: tip - 330 + along,
          width: valueAt(
            [
              [70, 0.95],
              [224, 0.72],
              [285, 0.25]
            ],
            along
          ),
          opacity: 0.95 * during(glide, 0, 1, 0.12)
        },
        twinkle: {
          x: grip.x,
          y: tip - 6,
          turn: 40 * between(time, 3800, 4600),
          width: spark,
          stretch: spark,
          opacity: spark > 0 ? 1 : 0
        }
      }
    }
  },
  beats: () => [{ at: 0, expression: "angry" }],
  behind: () => <TrickProp name="halo" shapes={HALO} />,
  overBody: ({ clothesColor, height }) => (
    <g transform={`translate(200 ${feetLine(height)})`}>
      <TrickProp
        name={["cloak-left", "cloak-right"]}
        shapes={cloak(CLOTHES_COLORS[clothesColor])}
      />
      <TrickProp name={["elbow-left", "elbow-right"]} shapes={ELBOW} />
    </g>
  ),
  front: ({ skin }) => (
    <>
      <TrickProp name="glow" shapes={GLOW} />
      <TrickProp name="sword" shapes={SWORD} />
      <TrickProp name="glint" shapes={GLINT} />
      <TrickProp name="twinkle" shapes={TWINKLE} />
      <TrickProp name={["fist-left", "fist-right"]} shapes={fist(SKIN_TONES[skin].base)} />
      <TrickProp name={["forearm-left", "forearm-right"]} shapes={FOREARM} />
    </>
  )
} satisfies Trick
