import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import {
  grip,
  MICROPHONE,
  MICROPHONE_STEEL,
  NOTE,
  NOTES,
  notesFrom,
  POOL
} from "@/features/portraits/constants/singing.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt } from "@/features/portraits/helpers/pose"
import { twinkle } from "@/features/portraits/helpers/props"
import { between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { Trick } from "@/features/portraits/types/trick.types"

const CATCH = 1050
const LET_GO = 5650
/** When the fist is all the way up, and when it comes down again. */
const PUNCH = 3650
const REST = 5350

/** Below this angle the shirt covers a part of the arm, so the longer one stays away. */
const RAISED = 52

const POLE: readonly Shape[] = [
  { d: "M0 0V100", strokeWidth: 12 },
  { d: "M0 0V100", stroke: MICROPHONE_STEEL, strokeWidth: 3 }
]

/** From the elbow down, without a line where it goes on into the arm. */
const forearm = (skin: string): readonly Shape[] => [
  { d: "M-15.4 0L-19 35V100H19L20.4 0Z", fill: skin, stroke: "none" },
  { d: "M-15.4 0L-19 35V100M20.4 0L19 100", strokeWidth: 7 }
]

/** Away from the arm is down. */
const fist = (skin: string): readonly Shape[] => [
  {
    d: "M-19 -14Q-27 -8 -26 8Q-26 24 -15 25Q-8 29 -2 25Q5 29 11 25Q24 26 25 12Q27 -8 19 -14Z",
    fill: skin
  },
  { d: "M-13 24V9M-1 25V9M11 24V9", strokeWidth: 4.5 },
  { d: "M-25 0Q-6 -8 12 0Q18 5 11 9Q-4 7 -14 9", fill: skin, strokeWidth: 5 }
]

const STARS = ["star-1", "star-2", "star-3", "star-4", "star-5", "star-6"]

const HOLD = { armRight: 27, legLeft: 23, legRight: 23 }

/** He catches a microphone on half a stand, sings, and punches the air. */
export const encore = {
  duration: 6500,
  frame: (time, body) => {
    const track = (...points: [number, number][]) => valueAt(points, time)
    const singing = during(time, 1600, 3350, 250)
    const beat = Math.abs(Math.sin(((time - 1600) / 420) * Math.PI)) * singing
    const sway = Math.sin(((time - 1600) / 840) * Math.PI) * singing
    const wide = track([3350, 0], [PUNCH, 1], [REST, 1], [6050, 0])
    const punch = track([3400, 0], [PUNCH - 40, 1.04], [PUNCH + 120, 1], [REST, 1], [6050, 0])
    const crouch = bump(time, 3330, 230, 160)

    const pose = {
      turn: 2.5 * sway - 3 * wide,
      pivot: 0,
      stretch: 1 - 0.03 * beat - 0.06 * crouch - 0.03 * bump(time, CATCH + 60, 60, 220),
      legLeft: HOLD.legLeft * wide + 5 * singing,
      legRight: HOLD.legRight * wide + 5 * singing,
      armLeft: 34 * singing + 12 * sway + 152 * punch,
      armRight: track(
        [150, 0],
        [650, 74],
        [CATCH, 74],
        [1600, 134],
        [3250, 134],
        [PUNCH, HOLD.armRight],
        [REST, HOLD.armRight],
        [LET_GO, 58],
        [6350, 0]
      ),
      headTurn: 5 * singing + 3 * sway + 8 * wide,
      headUp: -7 * wide
    }

    const hand = handAt(pose, body, "right")
    const held = time >= CATCH && time < LET_GO
    // It comes down from above, and leaves the same way.
    const away = held
      ? 0
      : time < CATCH
        ? 1 - between(time, 350, CATCH)
        : between(time, LET_GO, 6250)
    const microphone = {
      x: hand.x + 70 * away,
      y: hand.y + 620 * away * (time < CATCH ? away : 1),
      turn:
        track([CATCH, 8], [1600, -104], [3250, -104], [PUNCH, 5], [REST, 5], [LET_GO, 12]) -
        220 * away,
      opacity: time > 350 && time < 6250 ? 1 : 0
    }
    const ground = handAt({ ...HOLD, turn: -3, pivot: 0 }, body, "right").y

    // A straight arm of his size would end next to the ear, so it grows on the way up.
    const grown = valueAt(
      [
        [RAISED, 0],
        [150, 1]
      ],
      pose.armLeft
    )
    const elbow = 0.4 * body.arm
    const long = body.arm * (1 + 0.88 * grown)
    const along = (length: number) =>
      handAt({ armLeft: pose.armLeft }, { ...body, arm: length }, "left")
    const reaching = pose.armLeft > RAISED ? 1 : 0

    return {
      ...pose,
      zoom: 1 - 0.2 * track([0, 0], [800, 1], [5700, 1], [6500, 0]),
      props: {
        microphone,
        pole: { ...microphone, stretch: ground / 100 },
        grip: { ...hand, turn: microphone.turn, opacity: held ? 1 : 0 },
        forearm: {
          ...along(elbow),
          turn: pose.armLeft,
          stretch: (long - elbow) / 100,
          opacity: reaching
        },
        fist: { ...along(long), turn: pose.armLeft, opacity: reaching },
        pool: { x: 0, y: 2, opacity: during(time, 500, 6400, 600) },
        ...notesFrom(time, body, 1750),
        ...twinkle(STARS, time, PUNCH, { x: 0, y: body.height * 0.6 }, 200)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "smile", look: "up" },
    { at: CATCH, expression: "happy" },
    { at: 1550, expression: "roaring" },
    { at: 2350, expression: "blissful" },
    { at: 2650, expression: "roaring" },
    { at: 3250, expression: "angry" },
    { at: 3500, expression: "roaring" },
    { at: 4450, expression: "blissful" },
    { at: 5400, expression: "wink" },
    { at: 6100, expression: "happy" }
  ],
  behind: () => (
    <>
      <TrickProp name="pool" shapes={POOL} />
      <TrickProp name={NOTES} shapes={NOTE} />
      <TrickSparkles names={STARS} />
    </>
  ),
  overBody: ({ skin, height }) => (
    <g transform={`translate(200 ${feetLine(height)})`}>
      <TrickProp name="forearm" shapes={forearm(SKIN_TONES[skin].base)} />
      <TrickProp name="fist" shapes={fist(SKIN_TONES[skin].base)} />
    </g>
  ),
  front: ({ skin }) => (
    <>
      <TrickProp name="pole" shapes={POLE} />
      <TrickProp name="microphone" shapes={MICROPHONE} />
      <TrickProp name="grip" shapes={grip(SKIN_TONES[skin].base)} />
    </>
  )
} satisfies Trick
