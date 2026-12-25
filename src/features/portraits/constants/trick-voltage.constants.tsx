import { TrickProp } from "@/features/portraits/components/TrickProp"
import { handAt } from "@/features/portraits/helpers/pose"
import { arc, between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { Point, PropPose, Trick } from "@/features/portraits/types/trick.types"

const BLUE = "#5cc8ff"
const VIOLET = "#a98bff"

/** A line of light with a white core. The outline keeps it readable on a pale background. */
const electric = (d: string, color: string, width: number): readonly Shape[] => [
  { d, strokeWidth: width + 9 },
  { d, stroke: color, strokeWidth: width },
  { d, stroke: "#ffffff", strokeWidth: width * 0.4 }
]

/** Up from 0,0. */
const SMALL_ARCS = [
  electric("M0 0L16 -22L-6 -36L18 -62L2 -72L20 -100M-6 -36L-34 -50L-28 -68L-50 -82", BLUE, 7),
  electric("M0 0L-18 -18L6 -38L-14 -58L14 -78L4 -106M6 -38L34 -44L36 -64L60 -74", VIOLET, 7),
  electric("M0 0L22 -14L8 -40L32 -54L20 -86M8 -40L-18 -48L-10 -72L-36 -90M32 -54L58 -58", BLUE, 7)
]

/** Along the ground, to the right. */
const GROUND_ARCS = [
  electric(
    "M0 0L26 -20L44 2L78 -26L98 4L134 -14L158 6L186 0M78 -26L92 -54L118 -60M134 -14L152 -38",
    VIOLET,
    7
  ),
  electric(
    "M0 0L30 6L48 -22L80 4L110 -20L128 6L176 -4M48 -22L62 -50L54 -70M110 -20L140 -44",
    BLUE,
    7
  )
]

/** From the side towards the body, to the right. */
const SIDE_ARCS = [
  electric(
    "M0 0L40 -18L52 14L96 -10L104 20L150 4M52 14L70 44L100 48L112 76M96 -10L112 -40L142 -44L152 -72",
    BLUE,
    9
  ),
  electric(
    "M0 0L34 22L58 -8L90 18L120 -14L158 -4M58 -8L64 -42L92 -54L96 -82M90 18L104 50L136 56",
    VIOLET,
    9
  )
]

/** Over the head, from one hand to the other: these are 200 apart. */
const BRIDGES = [
  electric(
    "M-100 0L-128 -44L-104 -70L-126 -120L-84 -146L-80 -186L-34 -180L-8 -212L26 -186L72 -196L82 -150L124 -128L106 -76L130 -46L100 0M-126 -120L-160 -140L-158 -166M-8 -212L-20 -244L4 -262M124 -128L158 -136",
    BLUE,
    9
  ),
  electric(
    "M-100 0L-112 -52L-136 -76L-106 -114L-110 -156L-62 -168L-42 -204L4 -190L36 -214L66 -176L108 -164L104 -112L134 -84L112 -44L100 0M-136 -76L-168 -84M-42 -204L-60 -236M36 -214L58 -240L50 -262M134 -84L164 -104",
    VIOLET,
    9
  )
]

/** The first one, out of the hand. */
const SNAP = electric(
  "M0 0L36 -36L10 -62L62 -106L36 -134L88 -184L66 -208L112 -262M62 -106L104 -110L112 -146L150 -156M10 -62L-20 -88M36 -134L4 -162L12 -190",
  BLUE,
  12
)

const DOT: readonly Shape[] = [
  { d: "M0 -14Q2 -2 14 0Q2 2 0 14Q-2 2 -14 0Q-2 -2 0 -14Z", fill: "#ffffff", strokeWidth: 5 }
]
const DOTS = ["dot-1", "dot-2", "dot-3", "dot-4", "dot-5", "dot-6"]

const SNAP_AT = 950
/** How long a small arc stays in one place. */
const JUMP = 130

/** Where small arcs come out of the clothes: from the middle, as a part of the height, and turned. */
const BODY_SPOTS = [
  { side: -0.8, up: 0.4, turn: -80 },
  { side: 0.9, up: 0.27, turn: 75 },
  { side: 0.5, up: 0.13, turn: 60 },
  { side: -0.9, up: 0.22, turn: -65 },
  { side: 0.9, up: 0.43, turn: 100 },
  { side: -0.6, up: 0.1, turn: -100 },
  { side: 0.1, up: 0.3, turn: 20 }
]

const named = (name: string, count: number) =>
  Array.from({ length: count }, (_, index) => `${name}-${index + 1}`)

const HANDS = ["hand-left", "hand-right"] as const
const BODY_ARCS = named("body-arc", 3)
const GROUNDS = ["ground-left", "ground-right"] as const
const SIDES = named("side-arc", 4)

/** One drawing of a small arc at a time. All are listed, so that the others go out. */
function jumping(name: string, count: number, step: number, pose: PropPose) {
  return Object.fromEntries(
    named(name, count).map((each, index) => [
      each,
      { ...pose, opacity: index === step % count ? pose.opacity : 0 }
    ])
  )
}

/** Large arcs only glow and fade, slower than twice a second, so that nothing large flickers. */
const glowing = (time: number, period: number, offset: number) =>
  Math.min(1, Math.max(0, Math.sin((time / period + offset) * Math.PI * 2) * 2.4))

/** The first arc gives him a real fright. Then he finds he likes it, and it comes from everywhere. */
export const highVoltage = {
  duration: 6000,
  frame: (time, body) => {
    const fright = valueAt(
      [
        [SNAP_AT, 0],
        [SNAP_AT + 170, 1],
        [1950, 1],
        [2450, 0]
      ],
      time
    )
    const conduct = during(time, 2750, 5350, 550)
    // Out to feel the first crackle, and back together with the fright.
    const reach = valueAt(
      [
        [250, 0],
        [700, 1],
        [SNAP_AT, 1],
        [SNAP_AT + 170, 0]
      ],
      time
    )
    const shake = Math.sin(time / 17) * during(time, SNAP_AT + 350, 2150, 150)
    const pose = {
      x: -34 * fright + 2.5 * shake,
      up: 46 * bump(time, SNAP_AT + 170, 160, 190),
      turn: -6 * fright,
      pivot: 0,
      stretch: 1 + 0.05 * bump(time, SNAP_AT + 150, 140) - 0.07 * bump(time, SNAP_AT + 390, 110),
      legLeft: 9 * fright + 6 * conduct,
      legRight: 9 * fright + 6 * conduct,
      armLeft: 128 * fright + 148 * conduct + 3 * shake + 4 * Math.sin(time / 260) * conduct,
      armRight:
        42 * reach + 128 * fright + 148 * conduct - 3 * shake + 4 * Math.sin(time / 260) * conduct,
      headTurn: -5 * fright + 3 * Math.sin(time / 420) * conduct,
      headUp: 7 * bump(time, SNAP_AT + 170, 150, 260),
      zoom: 1 - 0.24 * during(time, 100, 5900, 600)
    }
    const hands = { left: handAt(pose, body, "left"), right: handAt(pose, body, "right") }
    // It stays where it came out, while the hand is pulled away.
    const from = handAt({ armRight: 42 }, body, "right")
    const since = between(time, SNAP_AT, SNAP_AT + 650)
    const step = Math.floor(time / JUMP)
    const around = during(time, 1500, 5450, 700)
    const size = 0.55 + 0.45 * around

    const handArc = (side: "left" | "right"): PropPose => {
      const sign = side === "left" ? -1 : 1
      const early = side === "right" && time > 550 && time < SNAP_AT ? 0.4 : 0
      const scale = Math.max(early, 0.9 * during(time, 2300, 5500, 350))
      return {
        ...hands[side],
        turn: sign * (95 - 50 * conduct) + (((step + sign) * 47) % 60) - 30,
        width: scale,
        stretch: scale,
        opacity: scale > 0.1 ? 1 : 0
      }
    }
    const bodyArc = (index: number) => {
      const jump = step + index * 3
      const spot = BODY_SPOTS[(jump * 5 + index * 2) % BODY_SPOTS.length]
      const at: Point = {
        x: pose.x * (1 - (spot?.up ?? 0)) + (spot?.side ?? 0) * body.half,
        y: (spot?.up ?? 0) * body.height + pose.up
      }
      return jumping(BODY_ARCS[index] ?? "", SMALL_ARCS.length, jump, {
        ...at,
        turn: spot?.turn,
        width: 0.8 * size,
        stretch: 0.8 * size,
        opacity: around > 0.15 && jump % 4 !== 0 ? 1 : 0
      })
    }
    const span = (hands.right.x - hands.left.x) / 200
    const bridge = during(time, 3150, 5000, 300)
    const swap = Math.min(1, Math.max(0, 0.5 + 1.6 * Math.sin(time / 170)))

    return {
      ...pose,
      props: {
        snap: {
          ...from,
          width: 0.5 + 0.5 * between(time, SNAP_AT, SNAP_AT + 70),
          stretch: 0.5 + 0.5 * between(time, SNAP_AT, SNAP_AT + 70),
          opacity: time < SNAP_AT ? 0 : 1 - between(time, SNAP_AT + 380, SNAP_AT + 750)
        },
        ...Object.fromEntries(
          DOTS.map((name, index) => {
            const angle = -0.7 + index * 0.55
            return [
              name,
              {
                x: from.x + Math.cos(angle) * 130 * since,
                y: from.y + Math.sin(angle) * 130 * since - 60 * since * since,
                turn: 200 * since,
                width: 1.5 * arc(since),
                stretch: 1.5 * arc(since),
                opacity: since > 0 && since < 1 ? 1 : 0
              }
            ]
          })
        ),
        ...jumping("hand-left", SMALL_ARCS.length, step + 1, handArc("left")),
        ...jumping("hand-right", SMALL_ARCS.length, step, handArc("right")),
        ...Object.assign({}, ...BODY_ARCS.map((_, index) => bodyArc(index))),
        ...Object.assign(
          {},
          ...GROUNDS.map((name, index) => {
            const sign = index === 0 ? -1 : 1
            const slow = Math.floor(time / 360) + index
            const width = (1 + ((slow * 3) % 4) * 0.12) * size
            return jumping(name, GROUND_ARCS.length, slow, {
              x: sign * (body.half + 6),
              y: 4,
              width: sign * width,
              stretch: width,
              opacity: around > 0.1 && slow % 5 !== 0 ? 1 : 0
            })
          })
        ),
        ...Object.fromEntries(
          SIDES.map((name, index) => {
            const sign = index % 2 === 0 ? 1 : -1
            const glow = glowing(time, 1100, index * 0.29) * during(time, 1750, 5300, 400)
            // It changes its height only while it can not be seen.
            const round = Math.floor(time / 1100 + index * 0.29)
            return [
              name,
              {
                x: -sign * 405,
                // One low and one high on each side, so that they never cross.
                y: body.height * ((index < 2 ? 0.24 : 0.7) + 0.12 * (round % 2)),
                turn: sign * (((round * 5 + index * 3) % 5) - 2) * 7,
                width: sign * (1.2 + 0.2 * glow),
                stretch: 1.2 + 0.2 * glow,
                opacity: glow
              }
            ]
          })
        ),
        "bridge-1": bridgeAt(hands, span, bridge * swap),
        "bridge-2": bridgeAt(hands, span, bridge * (1 - swap))
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 450, expression: "curious", look: "aside" },
    // This face comes faster than any other, and the fright grows out of it.
    { at: SNAP_AT, expression: "startled" },
    { at: SNAP_AT + 140, expression: "frightened" },
    { at: 2150, expression: "calm" },
    { at: 2850, expression: "smile" },
    { at: 3700, expression: "happy" },
    { at: 4900, expression: "smile" },
    { at: 5600, expression: "calm" }
  ],
  behind: () => (
    <>
      {SIDES.map((name, index) => (
        <TrickProp key={name} name={name} shapes={SIDE_ARCS[index < 2 ? 0 : 1] ?? []} />
      ))}
      {BRIDGES.map((shapes, index) => (
        <TrickProp key={index} name={`bridge-${index + 1}`} shapes={shapes} />
      ))}
    </>
  ),
  front: () => (
    <>
      {GROUNDS.flatMap((name) =>
        GROUND_ARCS.map((shapes, index) => (
          <TrickProp key={`${name}-${index}`} name={`${name}-${index + 1}`} shapes={shapes} />
        ))
      )}
      {[...HANDS, ...BODY_ARCS].flatMap((name) =>
        SMALL_ARCS.map((shapes, index) => (
          <TrickProp key={`${name}-${index}`} name={`${name}-${index + 1}`} shapes={shapes} />
        ))
      )}
      <TrickProp name="snap" shapes={SNAP} />
      <TrickProp name={DOTS} shapes={DOT} />
    </>
  )
} satisfies Trick

function bridgeAt(hands: { left: Point; right: Point }, span: number, opacity: number): PropPose {
  return {
    x: (hands.left.x + hands.right.x) / 2,
    y: (hands.left.y + hands.right.y) / 2 + 8,
    width: span,
    opacity
  }
}
