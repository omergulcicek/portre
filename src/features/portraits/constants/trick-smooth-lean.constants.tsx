import { PortraitSequins } from "@/features/portraits/components/PortraitSequins"
import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt } from "@/features/portraits/helpers/pose"
import { twinkle } from "@/features/portraits/helpers/props"
import { bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

const LEAN = 40
const SEQUINS = "lean-sequins"

const SPOTLIGHT: readonly Shape[] = [
  { d: "M-175 0A175 24 0 1 0 175 0A175 24 0 1 0 -175 0Z", fill: "#ffffff66", stroke: "none" },
  { d: "M-120 0A120 15 0 1 0 120 0A120 15 0 1 0 -120 0Z", fill: "#ffffff80", stroke: "none" }
]

const SPARKLES = ["lean-1", "lean-2", "lean-3", "lean-4"]
const GLITTER = ["glove-1", "glove-2", "glove-3"]

/** Down from the wrist, with the fingers apart. */
const GLOVE: readonly Shape[] = [
  {
    d: "M-17 -14V4L-33 21Q-38 30 -30 33Q-24 34 -18 27L-24 51Q-24 60 -16 60Q-10 59 -8 51L-5 36L-3 59Q-1 67 6 66Q13 64 12 56L9 35L18 52Q23 59 29 55Q34 51 31 43L21 24L30 28Q38 30 40 23Q41 17 34 13L17 2V-14Z",
    fill: "#fdfbf7"
  },
  { d: "M-19 -20H19V-7H-19Z", fill: "#fdfbf7" },
  { d: "M-8 8L-5 12M4 4L8 8M0 20L4 23M-12 20L-9 23M12 16L15 19", stroke: "#a9b3c9", strokeWidth: 4 }
]

/** The forearm from the elbow up to the hat, 100 long. */
const forearm = (cloth: string): readonly Shape[] => [
  { d: "M0 0V-92", strokeWidth: 40 },
  { d: "M0 0V-92", stroke: cloth, strokeWidth: 27 }
]

/** Up from the wrist, on the brim of the hat. */
const hand = (skin: string): readonly Shape[] => [
  {
    d: "M-14 6L-17 -14L-29 -24Q-36 -32 -28 -37Q-22 -40 -15 -33L-13 -55Q-11 -63 -4 -62Q2 -60 1 -53L4 -60Q8 -67 14 -63Q19 -59 16 -52L20 -53Q27 -53 27 -46L18 -14L14 6Z",
    fill: skin
  },
  { d: "M1 -53L-1 -34M16 -52L9 -32", strokeWidth: 4.5 }
]

const pose = ({ skin }: Portrait) => (
  <>
    <PortraitSequins id={SEQUINS} scale={1} />
    <TrickProp name="spare-arm" shapes={forearm(`url(#${SEQUINS})`)} />
    <TrickProp name="hat-hand" shapes={hand(SKIN_TONES[skin].base)} />
    <TrickProp name="glove" shapes={GLOVE} />
    <TrickSparkles names={[...SPARKLES, ...GLITTER]} />
  </>
)

/**
 * Leans over in one straight line, much further than anyone could, with both shoes flat on the floor.
 * Then the hat goes down over the eyes, with one hand on it, and the glove shows on the other side.
 */
export const smoothLean = {
  duration: 9000,
  frame: (time, body) => {
    const away = during(time, 100, 8800, 600)
    const turn = valueAt(
      [
        [1250, 0],
        [1500, -3],
        [2500, LEAN],
        [3900, LEAN],
        [4800, 0]
      ],
      time
    )
    const angle = (turn * Math.PI) / 180
    // One leg gets longer and the other one shorter, so that both reach the floor.
    const slope = (body.half / 2) * Math.tan(angle)
    const tip = during(time, 500, 1250, 220)
    const leaning = turn / LEAN
    const posing = during(time, 5000, 8300, 550)
    const beat = bump(time, 5600, 90, 200) + bump(time, 6400, 90, 200) + bump(time, 7200, 90, 200)
    const stance = {
      turn,
      pivot: 0,
      planted: 1,
      x: -120 * leaning,
      up: -Math.abs(slope) + 25 * (1 - Math.cos(angle)),
      legLeft: 5 * posing,
      legRight: 26 * posing,
      liftRight: slope / body.leg,
      liftLeft: -slope / body.leg + (0.1 + 0.03 * beat) * posing,
      armLeft: 10 * leaning + (42 + 3 * beat) * posing,
      armRight: -6 * leaning + 118 * posing
    }
    const elbow = handAt(stance, body, "right")
    // Where the brim is while the head is down.
    const brim = {
      x: 66 + stance.x,
      y: feetLine(body.portrait.height) - 166 - 4 * beat
    }
    const [dx, dy] = [brim.x - elbow.x, brim.y - elbow.y]
    const reach = (Math.atan2(dx, dy) * 180) / Math.PI
    const shown = posing > 0.86 ? 1 : 0
    const onArm = { turn: reach, opacity: shown }
    const glove: PropPose = {
      ...handAt(stance, body, "left"),
      turn: stance.armLeft + 4 * Math.sin(time / 160) * posing,
      width: posing,
      stretch: posing,
      opacity: posing > 0.1 ? 1 : 0
    }
    return {
      ...stance,
      headTurn: 6 * tip - 6 * leaning + 9 * posing,
      headUp: -5 * tip - (14 + 3 * beat) * posing,
      hatTurn: 9 * tip + 5 * leaning + 9 * posing,
      hatUp: -4 * tip + 5 * bump(time, 2500, 120, 260) - 25 * posing,
      zoom: 1 - 0.24 * away,
      props: {
        spotlight: { x: 0, y: 0, width: 0.6 + 0.4 * away, opacity: away },
        "spare-arm": { ...elbow, ...onArm, stretch: Math.hypot(dx, dy) / 100 },
        "hat-hand": { ...brim, ...onArm, turn: reach + 18 },
        glove,
        ...twinkle(SPARKLES, time, 2550, { x: 150, y: body.height * 0.82 }, 120),
        ...twinkle(GLITTER, time, 5700, { x: glove.x - 12, y: glove.y - 24 }, 42)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: 500, expression: "calm", look: "down" },
    { at: 1400, expression: "smile" },
    { at: 2600, expression: "wink" },
    { at: 3300, expression: "smile" },
    { at: 4900, expression: "confident", look: "down" },
    { at: 8200, expression: "happy" }
  ],
  behind: () => <TrickProp name="spotlight" shapes={SPOTLIGHT} />,
  front: pose
} satisfies Trick
