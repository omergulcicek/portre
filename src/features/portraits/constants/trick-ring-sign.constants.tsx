import { Shapes } from "@/features/portraits/components/Shapes"
import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { CLOTHES_COLORS, INK, SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt } from "@/features/portraits/helpers/pose"
import { twinkle } from "@/features/portraits/helpers/props"
import { bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

const GOLD = "#f6bf45"
const NAIL = "#ffffff99"

const STONES = {
  red: "#a81f33",
  green: "#2f9e5b",
  yellow: "#ffe14d",
  blue: "#3b7de0",
  turquoise: "#2fc4be",
  purple: "#9b59d0"
}

type Spot = readonly [x: number, y: number]

const oval = ([x, y]: Spot, wide: number, high: number, turn: number) => {
  const angle = (turn * Math.PI) / 180
  const [dx, dy] = [wide * Math.cos(angle), wide * Math.sin(angle)]
  const half = `A${wide} ${high} ${turn} 1 0`
  return `M${x - dx} ${y - dy}${half} ${x + dx} ${y + dy}${half} ${x - dx} ${y - dy}Z`
}

/** Round at its tip and open at its root, where it goes on into the hand. */
function finger([x, y]: Spot, [tipX, tipY]: Spot, wide: number): string {
  const long = Math.hypot(tipX - x, tipY - y)
  const [sideX, sideY] = [((y - tipY) / long) * (wide / 2), ((tipX - x) / long) * (wide / 2)]
  const r = wide / 2
  return `M${x + sideX} ${y + sideY}L${tipX + sideX} ${tipY + sideY}A${r} ${r} 0 0 0 ${tipX - sideX} ${tipY - sideY}L${x - sideX} ${y - sideY}`
}

/** A band across a finger that lies at this angle, and a stone on top of it. */
function ring(
  at: Spot,
  { turn, finger: wide, stone, size }: { turn: number; finger: number; stone: string; size: Spot }
): Shape[] {
  const angle = ((turn + 90) * Math.PI) / 180
  const [x, y] = at
  const reach = wide / 2 - 1
  const [dx, dy] = [Math.cos(angle) * reach, Math.sin(angle) * reach]
  const band = `M${x - dx} ${y - dy}L${x + dx} ${y + dy}`
  const [long, high] = size
  return [
    { d: band, strokeWidth: 13.5 },
    { d: band, stroke: GOLD, strokeWidth: 6 },
    { d: oval(at, long + 5, high + 5, turn), fill: GOLD, strokeWidth: 4.5 },
    { d: oval(at, long, high, turn), fill: stone, stroke: "none" },
    {
      d: oval([x - long * 0.35, y - high * 0.35], long * 0.3, high * 0.24, turn - 20),
      fill: "#ffffffcc",
      stroke: "none"
    }
  ]
}

/** The way of a sleeve from the wrist to the elbow, and the cuff at its end. */
function sleeve(way: string, cuff: string, cloth: string): Shape[] {
  return [
    { d: way, strokeWidth: 62 },
    { d: way, stroke: cloth, strokeWidth: 49 },
    { d: cuff, fill: cloth }
  ]
}

type Limb = { root: Spot; tip: Spot; wide: number }

type Hand = {
  elbow: Spot
  sleeve: string
  cuff: string
  palm: string
  back: string
  index: Limb
  curled: readonly Limb[]
}

/** The hand in front of the face, seen from its back. In the numbers of the 400 grid. */
const NEAR: Hand = {
  elbow: [264, 427],
  sleeve: "M157 394Q180 420 264 427",
  cuff: "M116 352Q152 364 190 348L195 375Q154 392 115 378Z",
  palm: "M124 362C112 344 110 332 112 302L134 248L154 242C178 258 189 288 187 316Q186 340 180 362Z",
  back: "M160 244C179 260 189 288 187 316Q186 340 180 362M115 320Q114 342 124 362",
  index: { root: [146, 254], tip: [118, 200], wide: 29 },
  curled: [
    { root: [156, 314], tip: [114, 315], wide: 22 },
    { root: [160, 292], tip: [108, 291], wide: 25 },
    { root: [166, 269], tip: [103, 264], wide: 28 }
  ]
}

/** The one below it, thumb up. */
const FAR: Hand & { thumb: Limb } = {
  elbow: [136, 427],
  sleeve: "M70 396Q90 420 136 427",
  cuff: "M36 360Q62 372 92 361L95 386Q62 398 35 384Z",
  palm: "M43 366C26 338 26 300 48 288L76 294L84 318L84 366Z",
  back: "M52 286C27 298 26 336 43 366M80 346L84 366",
  thumb: { root: [57, 300], tip: [69, 261], wide: 25 },
  index: { root: [50, 304], tip: [83, 290], wide: 23 },
  curled: [
    { root: [49, 353], tip: [77, 354], wide: 17 },
    { root: [47, 338], tip: [80, 337], wide: 19 },
    { root: [47, 321], tip: [81, 318], wide: 21 }
  ]
}

const GLINT: readonly Shape[] = [
  { d: "M0 -17Q2 -2 17 0Q2 2 0 17Q-2 2 -17 0Q-2 -2 0 -17Z", fill: "#ffffff", strokeWidth: 4 }
]

const GLINTS = ["glint-1", "glint-2", "glint-3"]

const SPARKLES = ["ring-1", "ring-2", "ring-3", "ring-4", "ring-5", "ring-6"]

const limb = ({ root, tip, wide }: Limb, fill: string): Shape => ({
  d: finger(root, tip, wide),
  fill
})

const nail = (at: Spot, turn: number): Shape => ({
  d: oval(at, 7, 5.5, turn),
  fill: NAIL,
  stroke: "none"
})

/** A finger with a name of its own, which turns around its root. */
function moving(name: string, part: Limb, fill: string, over: readonly Shape[]) {
  const [x, y] = part.root
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-prop={name}>
        <g transform={`translate(${-x} ${-y})`}>
          <Shapes shapes={[limb(part, fill), ...over]} />
        </g>
      </g>
    </g>
  )
}

const LINE = {
  stroke: INK,
  strokeWidth: 6.5,
  strokeLinejoin: "round",
  strokeLinecap: "round"
} as const

function hands({ skin, clothesColor }: Portrait) {
  const { base } = SKIN_TONES[skin]
  const cloth = CLOTHES_COLORS[clothesColor]
  return (
    <>
      <g data-prop="far" opacity="0" {...LINE}>
        <g transform={`translate(${-FAR.elbow[0]} ${-FAR.elbow[1]})`}>
          {moving("far-thumb", FAR.thumb, base, [nail([69, 262], -73)])}
          <Shapes shapes={[{ d: FAR.palm, fill: base, stroke: "none" }, { d: FAR.back }]} />
          {moving(
            "far-index",
            FAR.index,
            base,
            ring([59, 299], { turn: -22, finger: 23, stone: STONES.blue, size: [6.5, 6.5] })
          )}
          <Shapes
            shapes={[
              ...FAR.curled.map((part) => limb(part, base)),
              ...ring([55, 353], { turn: 0, finger: 17, stone: STONES.yellow, size: [6, 4] }),
              ...ring([54, 338], { turn: 0, finger: 19, stone: STONES.green, size: [7, 5] }),
              ...ring([54, 320], { turn: -6, finger: 21, stone: STONES.red, size: [8, 5.5] }),
              ...sleeve(FAR.sleeve, FAR.cuff, cloth)
            ]}
          />
        </g>
      </g>
      <g data-prop="near" opacity="0" {...LINE}>
        <g transform={`translate(${-NEAR.elbow[0]} ${-NEAR.elbow[1]})`}>
          <Shapes shapes={[{ d: NEAR.palm, fill: base, stroke: "none" }, { d: NEAR.back }]} />
          {moving("near-index", NEAR.index, base, [
            nail([119, 202], 64),
            ...ring([130, 227], { turn: 63, finger: 29, stone: STONES.turquoise, size: [7, 9] })
          ])}
          <Shapes
            shapes={[
              ...NEAR.curled.map((part) => limb(part, base)),
              ...ring([132, 315], { turn: 0, finger: 22, stone: STONES.green, size: [11, 7] }),
              ...ring([130, 292], { turn: 0, finger: 25, stone: STONES.purple, size: [8, 8] }),
              ...ring([133, 265], { turn: 6, finger: 28, stone: STONES.red, size: [23, 15] }),
              ...sleeve(NEAR.sleeve, NEAR.cuff, cloth)
            ]}
          />
        </g>
      </g>
      <TrickProp name={GLINTS} shapes={GLINT} />
      <TrickSparkles names={SPARKLES} />
    </>
  )
}

/** Both hands come up in front of the face and show their rings. */
export const ringSign = {
  duration: 5600,
  frame: (time, body) => {
    const floor = feetLine(body.portrait.height)
    const raised = (from: number, up: number, leave: number, to: number) =>
      valueAt(
        [
          [from, 0],
          [up, 1],
          [leave, 1],
          [to, 0]
        ],
        time
      )
    const near = raised(250, 1250, 4500, 5350)
    const far = raised(500, 1500, 4350, 5200)
    const wiggle = during(time, 1700, 4300, 300)
    // The forearm swings up from the elbow, which is where the small hand of the body is.
    const hand = (up: number, side: "left" | "right"): PropPose => {
      const size = 0.3 + 0.7 * up * up
      return {
        ...handAt({}, body, side),
        turn: -165 * (1 - up),
        width: size,
        stretch: size,
        opacity: Math.min(1, up * 12)
      }
    }
    const bent = (up: number, turn: number): PropPose => ({
      x: 0,
      y: 0,
      turn: turn * wiggle,
      opacity: up > 0 ? 1 : 0
    })
    const glint = (at: number, x: number, y: number): PropPose => {
      const size = bump(time, at, 220, 380)
      return {
        x: x - 200,
        y: floor - y,
        turn: 60 * size,
        width: size,
        stretch: size,
        opacity: size > 0 ? 1 : 0
      }
    }
    return {
      props: {
        near: hand(near, "right"),
        far: hand(far, "left"),
        "near-index": bent(near, 5 * Math.sin(time / 150)),
        "far-index": bent(far, 5 * Math.sin(time / 170 + 1)),
        "far-thumb": bent(far, 7 * Math.sin(time / 190)),
        "glint-1": glint(1900, 148, 256),
        "glint-2": glint(2700, 56, 315),
        "glint-3": glint(3500, 148, 256),
        ...twinkle(SPARKLES, time, 2100, { x: -112, y: floor - 262 }, 78)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 900, expression: "smile" },
    { at: 3000, expression: "wink" },
    { at: 3900, expression: "happy" }
  ],
  front: hands
} satisfies Trick
