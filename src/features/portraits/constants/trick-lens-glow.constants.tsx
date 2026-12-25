import type { ReactNode } from "react"

import { Shapes } from "@/features/portraits/components/Shapes"
import {
  CLOTHES_COLORS,
  clothesDetail,
  INK,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import { handAt } from "@/features/portraits/helpers/pose"
import { between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { Trick } from "@/features/portraits/types/trick.types"

/** How far the glasses slip down, and when the finger has them back in place. */
const SLIP = 20
const CLICK = 1850
/** The middle of the lenses, from the origin of `onHead`, and how far each is to the side. */
const LENS_LINE = 97
const LENS_SIDE = 34
/** Inside the line of the frame. */
const GLASS = "M-26 0A26 25 0 1 1 26 0A26 25 0 1 1 -26 0Z"
const CLIP = "lens-glow-glass"

const LIGHT = "#1fb8ff"
const WHITE = "#ffffff"
const MINT = "#a8f5d8"

/** Around the pupil, so the eye stays clear. */
const TRACK: readonly Shape[] = [
  { d: "M-20 0A20 20 0 1 1 20 0A20 20 0 1 1 -20 0Z", stroke: "#ffffff66", strokeWidth: 4 }
]
const LOADER: readonly Shape[] = [
  { d: "M0 -20A20 20 0 0 1 14.1 14.1", stroke: WHITE, strokeWidth: 4.5 }
]

/** Words of a program, too small to read. */
const CODE: readonly Shape[] = [
  { d: "M-17 -14H-7M1 -14H15", stroke: WHITE, strokeWidth: 4.5 },
  { d: "M-9 0H7M15 0H17", stroke: MINT, strokeWidth: 4.5 },
  { d: "M-17 14H-1M7 14H11", stroke: WHITE, strokeWidth: 4.5 }
]

const GLINT: readonly Shape[] = [
  { d: "M-14 34L6 -34H18L-2 34Z", fill: "#ffffffdd", stroke: "none" },
  { d: "M4 34L24 -34H28L8 34Z", fill: "#ffffffdd", stroke: "none" }
]

const part = (name: string, shapes: readonly Shape[]) => (
  <g data-prop={name} opacity="0">
    <Shapes shapes={shapes} />
  </g>
)

/** The same picture in both lenses. */
function reflection(): ReactNode {
  return (
    <g data-prop="lenses" opacity="0" strokeLinecap="round">
      <clipPath id={CLIP}>
        <path d={GLASS} />
      </clipPath>
      {[-LENS_SIDE, LENS_SIDE].map((x) => (
        <g key={x} transform={`translate(${x} 0)`} clipPath={`url(#${CLIP})`}>
          {part("glow", [{ d: GLASS, fill: LIGHT }])}
          <g data-prop="loading" opacity="0">
            <Shapes shapes={TRACK} />
            {part("loader", LOADER)}
          </g>
          {part("code", CODE)}
          {part("glint", GLINT)}
        </g>
      ))}
    </g>
  )
}

/** Where the forearm turns, in the numbers of the 400 grid like all of the hand. */
const ELBOW = { x: 88, y: 411 }
const SLEEVE = "M116 374Q108 398 88 411"

/** His right hand from its back, with the index finger under the rim of the glasses. */
function hand({ skin, clothesColor }: Portrait): ReactNode {
  const { base } = SKIN_TONES[skin]
  const cloth = CLOTHES_COLORS[clothesColor]
  return (
    <g
      data-prop="hand"
      opacity="0"
      stroke={INK}
      strokeWidth="6.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform={`translate(${-ELBOW.x} ${-ELBOW.y})`}>
        <Shapes
          shapes={[
            {
              d: "M96 348C92 328 92 308 103 292L127 282Q139 276 144 287Q148 295 143 300Q154 299 156 309Q157 317 150 320Q157 323 154 331Q151 338 142 338L140 348Z",
              fill: base
            },
            { d: "M143 300L132 303M150 320L137 321", strokeWidth: 5.5 },
            // The thumb and the index finger are open where they grow out of the hand.
            { d: "M96 334L77 300A10.5 10.5 0 0 1 95 288L110 310", fill: base },
            { d: "M103 296L126 232A13 13 0 0 1 150 241L128 300", fill: base },
            { d: SLEEVE, strokeWidth: 62 },
            { d: SLEEVE, stroke: cloth, strokeWidth: 49 },
            { d: "M89 338Q117 350 147 340L146 364Q115 374 87 361Z", fill: cloth },
            {
              d: "M103 352V357M117 354V359M131 352V357",
              stroke: clothesDetail(clothesColor),
              strokeWidth: 4.5
            }
          ]}
        />
      </g>
    </g>
  )
}

/** Pushes the glasses up with one finger, and a program starts in the lenses. */
export const lensGlow = {
  duration: 5400,
  frame: (time, body) => {
    const glassesDown =
      SLIP *
      valueAt(
        [
          [250, 0],
          [850, 1],
          [1500, 1],
          [CLICK - 60, -0.14],
          [CLICK + 120, 0]
        ],
        time
      )
    const raised = valueAt(
      [
        [750, 0],
        [1450, 1],
        [2450, 1],
        [3250, 0]
      ],
      time
    )
    const armLeft = 25 * raised
    const headUp = -4 * during(time, 300, 1700, 500) + 4 * bump(time, CLICK, 250, 450)
    const elbow = handAt({ armLeft }, body, "left")
    const size = 0.4 + 0.6 * raised
    const loading = during(time, CLICK + 150, 3250, 250)
    const running = during(time, 3150, 4350, 250)
    return {
      armLeft,
      glassesDown,
      headUp,
      headTurn: 3 * during(time, 2700, 5200, 800),
      props: {
        hand: {
          x: elbow.x,
          // The finger stays at the frame while it pushes.
          y: elbow.y - glassesDown + headUp,
          turn: -165 * (1 - raised),
          width: size,
          stretch: size,
          opacity: Math.min(1, raised * 8)
        },
        lenses: { x: 0, y: -LENS_LINE - glassesDown, opacity: during(time, 100, 5300, 100) },
        glow: { x: 0, y: 0, opacity: 0.42 * during(time, CLICK - 50, 4700, 350) },
        loading: { x: 0, y: 0, opacity: loading },
        loader: { x: 0, y: 0, turn: 720 * between(time, CLICK + 150, 3250) },
        code: { x: 0, y: -34 + 68 * between(time, 3150, 4350), opacity: running },
        glint: {
          x: -56 + 112 * between(time, 4450, 5000),
          y: 0,
          opacity: during(time, 4400, 5050, 80)
        }
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 2250, expression: "confident" }
  ],
  onHead: reflection,
  front: hand
} satisfies Trick
