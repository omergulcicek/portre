import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import {
  grip,
  MICROPHONE,
  NOTE,
  NOTES,
  notesFrom,
  POOL
} from "@/features/portraits/constants/singing.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt } from "@/features/portraits/helpers/pose"
import { arc, between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { PropPose, Trick, TrickBody } from "@/features/portraits/types/trick.types"

const SING_AT = 1300
const HIGH_NOTE = 3300
const LAST_NOTE = 5000
const DOWN_AT = 6700
const END = 7600

/** From the elbow up to the wrist, 100 long. */
const forearm = (skin: string): readonly Shape[] => [
  { d: "M0 0V-100", strokeWidth: 40 },
  { d: "M0 0V-100", stroke: skin, strokeWidth: 27 }
]

/** A flower of the audience, with its head up. */
const FLOWER: readonly Shape[] = [
  { d: "M0 4V40", strokeWidth: 10 },
  { d: "M0 4V40", stroke: "#4f9a5b", strokeWidth: 4 },
  {
    d: "M0 8C-14 8 -22 -2 -19 -14C-14 -24 -6 -20 0 -26C6 -20 14 -24 19 -14C22 -2 14 8 0 8Z",
    fill: "#ee4468",
    strokeWidth: 6
  },
  { d: "M-8 -10C-6 -18 6 -18 8 -10C8 -4 -3 -3 -3 -9", stroke: "#b3234a", strokeWidth: 4 }
]

/** Where each one lands, next to the feet, and when it is thrown. */
const THROWN = [
  { name: "flower-1", x: -190, at: 4500, turn: -110 },
  { name: "flower-2", x: 180, at: 4700, turn: 100 },
  { name: "flower-3", x: -120, at: 4950, turn: -75 },
  { name: "flower-4", x: 125, at: 5150, turn: 80 }
]

const flowers = (time: number): Record<string, PropPose> =>
  Object.fromEntries(
    THROWN.map(({ name, x, at, turn }) => {
      const way = between(time, at, at + 900)
      return [
        name,
        {
          x: x * (1 + 1.3 * (1 - way)),
          y: 12 + 330 * arc(way) + 150 * (1 - way),
          turn: turn + 300 * (1 - way) * Math.sign(turn),
          opacity: during(time, at, END - 100, 200)
        }
      ]
    })
  )

const GLINTS = ["glint-1", "glint-2", "glint-3", "glint-4", "glint-5", "glint-6", "glint-7"]

/** The stones of the crown light up from one side to the other, again and again. */
const glints = (time: number, { height }: TrickBody): Record<string, PropPose> =>
  Object.fromEntries(
    GLINTS.map((name, index) => {
      const angle = ((index - 3) * 26 * Math.PI) / 180
      const size = [HIGH_NOTE, HIGH_NOTE + 900, LAST_NOTE, LAST_NOTE + 900].reduce(
        (most, at) => Math.max(most, bump(time, at + index * 70, 160, 330)),
        0
      )
      return [
        name,
        {
          x: 158 * Math.sin(angle),
          y: height - 160 + 158 * Math.cos(angle),
          turn: 60 * size,
          width: 1.3 * size,
          stretch: 1.3 * size,
          opacity: size > 0 ? 1 : 0
        }
      ]
    })
  )

/** A song for the audience, up to the highest note. The crown glitters, and flowers fly onto the stage. */
export const aria = {
  duration: END,
  frame: (time, body) => {
    const track = (...points: [number, number][]) => valueAt(points, time)
    const singing = during(time, SING_AT, DOWN_AT - 200, 400)
    const sway = Math.sin(((time - SING_AT) / 1100) * Math.PI) * singing
    const high = track([HIGH_NOTE - 500, 0], [HIGH_NOTE, 1], [4300, 1], [4700, 0.2])
    const last = track([LAST_NOTE - 300, 0], [LAST_NOTE, 1], [6200, 1], [DOWN_AT, 0])

    const held = during(time, 250, END - 100, 1050)
    const pose = {
      turn: 2 * sway,
      pivot: 0,
      stretch: 1 + 0.02 * Math.max(high, last),
      armRight: 26 * held,
      foldRight: 0.42 * held,
      armLeft: singing * (38 + 12 * sway) + 45 * high + 95 * last,
      headTurn: 3 * sway - 4 * Math.max(high, last),
      headUp: 4 * Math.max(high, last)
    }
    // The arm is the upper one now, and another one goes on from its hand up to the mouth.
    const elbow = handAt(pose, body, "right")
    const mouth = feetLine(body.portrait.height) - 255
    const near = { x: 50 + mouth * Math.sin((pose.turn * Math.PI) / 180), y: mouth - 62 }
    const wrist = {
      x: elbow.x + (near.x - elbow.x) * held,
      y: elbow.y + (near.y - elbow.y) * held
    }
    const [dx, dy] = [wrist.x - elbow.x, wrist.y - elbow.y]
    const shown = held > 0.03 ? 1 : 0
    const hand = { ...wrist, turn: 12 - 50 * held, opacity: shown }
    const size = Math.min(1, held * 3)

    return {
      ...pose,
      zoom: 1 - 0.16 * track([0, 0], [800, 1], [DOWN_AT, 1], [END, 0]),
      props: {
        forearm: {
          ...elbow,
          turn: (Math.atan2(dx, dy) * 180) / Math.PI,
          stretch: Math.hypot(dx, dy) / 100,
          opacity: shown
        },
        microphone: { ...hand, width: size, stretch: size },
        grip: hand,
        pool: { x: 0, y: 2, opacity: during(time, 400, END - 100, 600) },
        ...notesFrom(time, body, SING_AT + 300),
        ...glints(time, body),
        ...flowers(time)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: SING_AT, expression: "happy" },
    { at: 1900, expression: "blissful" },
    { at: 2500, expression: "happy" },
    { at: HIGH_NOTE - 200, expression: "surprised", look: "up" },
    { at: 4350, expression: "blissful" },
    { at: LAST_NOTE - 150, expression: "happy" },
    { at: 6200, expression: "wink" },
    { at: 6900, expression: "smile" }
  ],
  behind: () => (
    <>
      <TrickProp name="pool" shapes={POOL} />
      <TrickProp name={NOTES} shapes={NOTE} />
    </>
  ),
  front: ({ skin }) => (
    <>
      <TrickSparkles names={GLINTS} />
      <TrickProp name={THROWN.map(({ name }) => name)} shapes={FLOWER} />
      <TrickProp name="forearm" shapes={forearm(SKIN_TONES[skin].base)} />
      <TrickProp name="microphone" shapes={MICROPHONE} />
      <TrickProp name="grip" shapes={grip(SKIN_TONES[skin].base)} />
    </>
  )
} satisfies Trick
