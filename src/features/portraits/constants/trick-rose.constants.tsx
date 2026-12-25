import { PortraitBrocade } from "@/features/portraits/components/PortraitBrocade"
import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { KAFTAN, SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt } from "@/features/portraits/helpers/pose"
import { twinkle } from "@/features/portraits/helpers/props"
import { bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

const BROCADE = "rose-brocade"
const PETAL = "#ee4468"
const PETAL_SHADE = "#b3234a"
const LEAF = "#4f9a5b"

/** Up from the hand at 0,0. */
const ROSE: readonly Shape[] = [
  { d: "M0 34V-40", strokeWidth: 12 },
  { d: "M0 34V-40", stroke: LEAF, strokeWidth: 5 },
  { d: "M2 -18Q10 -36 28 -32Q24 -14 2 -18Z", fill: LEAF, strokeWidth: 5 },
  {
    d: "M0 -34C-20 -34 -32 -50 -28 -70C-24 -78 -16 -78 -12 -84C-4 -92 4 -92 12 -84C16 -78 24 -78 28 -70C32 -50 20 -34 0 -34Z",
    fill: PETAL
  },
  {
    d: "M-27 -68C-16 -70 -4 -60 0 -36M27 -68C18 -70 8 -62 5 -50M-13 -70C-10 -82 10 -82 12 -70C12 -60 -4 -58 -5 -67C-4 -73 4 -73 5 -68",
    stroke: PETAL_SHADE,
    strokeWidth: 4.5
  }
]

const SPARKLES = ["rose-1", "rose-2", "rose-3", "rose-4"]

/** From the elbow up to the wrist, 100 long. */
const FOREARM: readonly Shape[] = [
  { d: "M0 0V-88", strokeWidth: 42 },
  { d: "M0 0V-88", stroke: `url(#${BROCADE})`, strokeWidth: 29 }
]

const CUFF: readonly Shape[] = [{ d: "M-21 6H21V20H-21Z", fill: KAFTAN.gold }]

const fist = (skin: string): readonly Shape[] => [
  { d: "M-15 8C-20 -4 -16 -17 -3 -18C12 -19 19 -8 15 8Z", fill: skin },
  { d: "M-14 -4H-3M-13 3H-3", strokeWidth: 4 }
]

const inHand = ({ skin }: Portrait) => (
  <>
    <PortraitBrocade id={BROCADE} scale={1} />
    <TrickProp name="rose-arm" shapes={FOREARM} />
    <TrickProp name="rose-cuff" shapes={CUFF} />
    <TrickProp name="rose" shapes={ROSE} />
    <TrickProp name="rose-fist" shapes={fist(SKIN_TONES[skin].base)} />
    <TrickSparkles names={SPARKLES} />
  </>
)

const LIFT_AT = 1700
const SCENT_AT = 2900
const LOWER_AT = 5600

/** A rose opens in his hand. He takes in its scent with his eyes closed. */
export const roseScent = {
  duration: 7600,
  frame: (time, body) => {
    const raised = during(time, 300, 7300, 700)
    const near = valueAt(
      [
        [LIFT_AT, 0],
        [SCENT_AT, 1],
        [LOWER_AT, 1],
        [LOWER_AT + 1000, 0]
      ],
      time
    )
    const breath = bump(time, 3900, 900, 1000)
    const stance = {
      armRight: 10 * raised + 3 * near,
      stretch: 1 + 0.018 * breath,
      headTurn: 5 * near - 3 * breath,
      headUp: -4 * near + 6 * breath
    }
    const elbow = handAt(stance, body, "right")
    const eyes = feetLine(body.portrait.height) - 200
    // In front of the chest first, then right under the nose.
    const held = { x: elbow.x - 26 + 6 * near, y: elbow.y + 66 }
    const nose = { x: 60, y: eyes - 84 }
    const out = {
      x: elbow.x + (held.x - elbow.x) * raised,
      y: elbow.y + (held.y - elbow.y) * raised
    }
    const wrist = {
      x: out.x + (nose.x - out.x) * near,
      y: out.y + (nose.y - out.y) * near + 4 * breath
    }
    const [dx, dy] = [wrist.x - elbow.x, wrist.y - elbow.y]
    const reach = (Math.atan2(dx, dy) * 180) / Math.PI
    const shown = raised > 0.04 ? 1 : 0
    const open = during(time, 800, 7000, 500)
    const lean = 12 - 50 * near
    const hand: PropPose = { ...wrist, turn: reach * 0.7, opacity: shown }

    return {
      ...stance,
      props: {
        "rose-arm": { ...elbow, turn: reach, stretch: Math.hypot(dx, dy) / 100, opacity: shown },
        "rose-cuff": { ...wrist, turn: reach, opacity: shown },
        "rose-fist": hand,
        rose: { ...wrist, turn: lean, width: open, stretch: open, opacity: open > 0.02 ? 1 : 0 },
        ...twinkle(SPARKLES, time, 1000, { x: wrist.x + 12, y: wrist.y + 60 }, 48)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 700, expression: "calm", look: "aside" },
    { at: LIFT_AT, expression: "calm", look: "down" },
    { at: SCENT_AT, expression: "languidClosed" },
    { at: 5000, expression: "confident" },
    { at: 6700, expression: "calm" }
  ],
  front: inHand
} satisfies Trick
