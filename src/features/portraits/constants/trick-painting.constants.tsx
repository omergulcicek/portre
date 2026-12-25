import { PaintedValley } from "@/features/portraits/components/PaintedValley"
import { PortraitPleats } from "@/features/portraits/components/PortraitPleats"
import { TrickProp } from "@/features/portraits/components/TrickProp"
import { GOWN, SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import { during, valueAt } from "@/features/portraits/helpers/track"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { Point, PropPose, Trick } from "@/features/portraits/types/trick.types"

const PLEATS = "painting-pleats"
const VALLEY = "valley"

/** As long as a half of the arm that hangs down. */
const UPPER = 60
const LOWER = 57

/** Up from 0,0. */
const sleeve = (length: number, cloth: string): readonly Shape[] => [
  { d: `M0 0V${-length}`, strokeWidth: 42 },
  { d: `M0 0V${-length}`, stroke: cloth, strokeWidth: 29 }
]

/** Up from the wrist, at ease, with the thumb on the left. */
const hand = (skin: string): readonly Shape[] => [
  {
    d: "M-13 10L-15 -6C-24 -10 -27 -18 -24 -24C-20 -28 -15 -24 -12 -20C-13 -30 -13 -40 -9 -45C-5 -49 0 -46 0 -40C1 -50 10 -50 10 -41C12 -46 19 -44 18 -36L15 10Z",
    fill: skin
  },
  { d: "M0 -40L-1 -23M10 -41L8 -23", strokeWidth: 4 }
]
const SILK: readonly Shape[] = [
  ...sleeve(LOWER, GOWN.sleeve),
  {
    d: "M-7 -6Q-2 -20 -7 -40M4 -14Q8 -28 3 -48",
    stroke: GOWN.sleeveFold,
    strokeWidth: 4.5
  }
]

const SIDES = ["right", "left"] as const

const arms = ({ skin }: Portrait) => (
  <>
    <PortraitPleats id={PLEATS} scale={1} />
    {SIDES.map((side) => (
      <g key={side}>
        <TrickProp name={`painting-upper-${side}`} shapes={sleeve(UPPER, `url(#${PLEATS})`)} />
        <TrickProp name={`painting-hand-${side}`} shapes={hand(SKIN_TONES[skin].base)} />
        <TrickProp name={`painting-lower-${side}`} shapes={SILK} />
      </g>
    ))}
  </>
)

const toward = (from: Point, to: Point) => ({
  turn: (Math.atan2(to.x - from.x, to.y - from.y) * 180) / Math.PI,
  length: Math.hypot(to.x - from.x, to.y - from.y)
})

const mix = (from: Point, to: Point, part: number): Point => ({
  x: from.x + (to.x - from.x) * part,
  y: from.y + (to.y - from.y) * part
})

/** Sits for the painting: the valley comes up behind her, and one hand comes to rest on the other. */
export const painting = {
  duration: 7000,
  frame: (time, body) => {
    const sitting = (late: number) =>
      valueAt(
        [
          [500 + late, 0],
          [1700 + late, 1],
          [5300 - late, 1],
          [6400 - late, 0]
        ],
        time
      )
    // Exactly over the arms that hang down, and only once they move, so nobody sees them come.
    const shown = during(time, 540, 6440, 90)

    const arm = (side: (typeof SIDES)[number], part: number, elbow: Point, wrist: Point) => {
      const sign = side === "right" ? 1 : -1
      const joint = { x: sign * (body.shoulder.x + 9), y: body.shoulder.y - 8 }
      const hanging = { x: sign * (body.shoulder.x + 12), y: joint.y - UPPER }
      const bent = mix(hanging, { x: sign * elbow.x, y: body.shoulder.y - elbow.y }, part)
      // Around the elbow, and not through the body.
      const down = { x: hanging.x, y: hanging.y - LOWER }
      const goal = { x: sign * wrist.x, y: body.shoulder.y - wrist.y }
      const from = toward(hanging, down)
      const to = toward({ x: sign * elbow.x, y: body.shoulder.y - elbow.y }, goal)
      const start = 180 * sign
      // Past the front of the body, the short way.
      const across = ((to.turn - start + 540) % 360) - 180
      const turn = start + across * part
      const length = from.length + (to.length - from.length) * part
      const angle = (turn * Math.PI) / 180
      const upper = toward(joint, bent)
      // Out of the round end of the sleeve.
      const palm = {
        x: bent.x + Math.sin(angle) * (length + 15),
        y: bent.y + Math.cos(angle) * (length + 15)
      }
      return {
        [`painting-upper-${side}`]: {
          ...joint,
          turn: upper.turn,
          stretch: upper.length / UPPER,
          opacity: shown
        },
        [`painting-lower-${side}`]: { ...bent, turn, stretch: length / LOWER, opacity: shown },
        [`painting-hand-${side}`]: { ...palm, turn, width: -sign, opacity: shown }
      } satisfies Record<string, PropPose>
    }

    const right = sitting(0)
    const left = sitting(250)
    return {
      // Behind the body, where the ones in front take their place.
      armRight: -13 * right,
      armLeft: -13 * left,
      headTurn: -2 * right,
      props: {
        [VALLEY]: { x: 0, y: 0, opacity: during(time, 100, 6700, 900) },
        ...arm("right", right, { x: 84, y: 54 }, { x: -4, y: 72 }),
        ...arm("left", left, { x: 84, y: 52 }, { x: 8, y: 57 })
      }
    }
  },
  beats: () => [{ at: 0, expression: "calm" }],
  behind: ({ height }) => <PaintedValley name={VALLEY} height={height} />,
  front: arms
} satisfies Trick
