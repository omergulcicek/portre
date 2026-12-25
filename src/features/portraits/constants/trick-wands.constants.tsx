import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import {
  burst,
  CAKE,
  DROP,
  FEATHER,
  FLASK,
  SMOKE,
  SNITCH
} from "@/features/portraits/constants/trick-shapes.constants"
import { handAt, zoomFor } from "@/features/portraits/helpers/pose"
import { twinkle } from "@/features/portraits/helpers/props"
import { between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Pose, Trick, TrickBody } from "@/features/portraits/types/trick.types"

const SPARKLES = ["sparkle-1", "sparkle-2", "sparkle-3", "sparkle-4"]

/** From the hand to the end of a wand, which goes on where the arm ends. */
function wandTip(pose: Partial<Pose>, body: TrickBody) {
  const hand = handAt(pose, body, "right")
  const angle = (((pose.armRight ?? 0) + (pose.heldRight ?? 0) + 20) * Math.PI) / 180
  return { x: hand.x + 78 * Math.sin(angle), y: hand.y - 78 * Math.cos(angle) }
}

const CATCH = 3000

/** The golden snitch flies around the head until the free hand has it. */
export const snitch = {
  duration: 4500,
  frame: (time, body) => {
    const pose = {
      armLeft: 128 * during(time, 2550, 4300, 420),
      armRight: 34 * during(time, 700, 3900, 400),
      headTurn: 5 * Math.sin(time / 330) * during(time, 500, 2700, 300)
    }
    const hand = handAt({ armLeft: 128 }, body, "left")
    const angle = time / 330
    const way = between(time, CATCH - 550, CATCH)
    const near = way * way * (3 - 2 * way)
    const round = {
      x: 165 * Math.cos(angle),
      y: body.height * 0.72 + 95 * Math.sin(angle * 1.4) + 14 * Math.sin(time / 60)
    }
    const at = handAt(pose, body, "left")
    const caught = time > CATCH
    return {
      ...pose,
      up: 12 * bump(time, CATCH, 220, 260),
      zoom: 1 - (1 - zoomFor(body.height + 110)) * during(time, 200, 4300, 500),
      props: {
        snitch: {
          x: caught ? at.x - 6 : round.x + (hand.x - round.x) * near,
          y: caught ? at.y + 26 : round.y + (hand.y + 26 - round.y) * near,
          width: 0.9 - 0.12 * Math.abs(Math.sin(time / 34)) * (caught ? 0 : 1),
          stretch: 0.9,
          opacity: Math.min(between(time, 150, 500), 1 - between(time, 3950, 4250))
        },
        ...twinkle(SPARKLES, time, CATCH, { x: hand.x, y: hand.y + 26 }, 74)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "curious", look: "up" },
    { at: 1100, expression: "surprised", look: "aside" },
    { at: 1900, expression: "curious", look: "up" },
    { at: 3000, expression: "happy" }
  ],
  front: () => (
    <>
      <TrickProp name="snitch" shapes={SNITCH} />
      <TrickSparkles names={SPARKLES} />
    </>
  )
} satisfies Trick

/** Swish and flick, and a feather floats. */
export const feather = {
  duration: 4800,
  frame: (time, body) => {
    const flick = 16 * Math.sin(time / 110) * during(time, 500, 1300, 200)
    const pose = {
      armRight: valueAt(
        [
          [150, 0],
          [600, 62],
          [1300, 62],
          [2600, 122],
          [3700, 116],
          [4600, 0]
        ],
        time
      ),
      heldRight: flick,
      armLeft: 16 * during(time, 900, 4000, 500)
    }
    const rise = valueAt(
      [
        [1200, 0],
        [2700, 1],
        [3600, 0.92],
        [4500, 0]
      ],
      time
    )
    return {
      ...pose,
      zoom: 1 - (1 - zoomFor(body.height + 120)) * during(time, 1200, 4500, 600),
      props: {
        feather: {
          x: -150 + 60 * rise + 22 * Math.sin(time / 420) * rise,
          y: 34 + (body.height + 20) * rise,
          turn: 14 * Math.sin(time / 380),
          opacity: during(time, 200, 4700, 350)
        },
        ...twinkle(SPARKLES, time, 1250, wandTip({ armRight: 62 }, body), 48)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "thoughtful", look: "down" },
    { at: 1300, expression: "curious", look: "aside" },
    { at: 2100, expression: "smile", look: "up" },
    { at: 3500, expression: "happy" }
  ],
  front: () => (
    <>
      <TrickProp name="feather" shapes={FEATHER} />
      <TrickSparkles names={SPARKLES} />
    </>
  )
} satisfies Trick

const PUFFS = ["puff-1", "puff-2", "puff-3", "puff-4", "puff-5"]
const BANG = 1500

/** The spell goes off in his own face. */
export const backfire = {
  duration: 4400,
  frame: (time, body) => {
    const shaken = Math.sin(time / 38) * during(time, BANG, 2500, 200)
    const pose = {
      armRight: valueAt(
        [
          [150, 0],
          [700, 100],
          [1250, 150],
          [BANG, 96],
          [2700, 90],
          [3500, 0]
        ],
        time
      ),
      heldRight: 18 * Math.sin(time / 70) * during(time, 700, BANG, 150),
      armLeft: 74 * during(time, BANG - 50, 2700, 260),
      headTurn: 5 * shaken,
      x: 3 * shaken,
      up: 20 * bump(time, BANG + 90, 110, 160)
    }
    return {
      ...pose,
      props: Object.fromEntries(
        PUFFS.map((name, index) => {
          const way = between(time, BANG + index * 70, BANG + 1500 + index * 120)
          const angle = index * 1.26
          return [
            name,
            {
              x: 95 * Math.cos(angle) * (0.4 + way),
              y: body.height * 0.68 + 70 * Math.sin(angle) + 130 * way,
              turn: 30 * way,
              width: 0.4 + 1.1 * way,
              stretch: 0.4 + 1.1 * way,
              opacity: way === 0 ? 0 : 1 - between(way, 0.55, 1)
            }
          ]
        })
      )
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: 700, expression: "thoughtful", look: "up" },
    { at: 1480, expression: "startled" },
    { at: 2200, expression: "dizzy" },
    { at: 3300, expression: "sheepish" }
  ],
  front: () => <TrickProp name={PUFFS} shapes={SMOKE} />
} satisfies Trick

const BURSTS = [
  { name: "burst-1", color: "#e0574d", at: 1150, x: -130, y: 60 },
  { name: "burst-2", color: "#f5bd42", at: 1700, x: 120, y: 120 },
  { name: "burst-3", color: "#2fb5b0", at: 2250, x: -20, y: 165 },
  { name: "burst-4", color: "#8f76c4", at: 2800, x: 150, y: 20 },
  { name: "burst-5", color: "#f29ab2", at: 3250, x: -150, y: 150 }
]

/** One flick of the wand for every burst. */
export const fireworks = {
  duration: 4700,
  frame: (time, body) => {
    const flicks = BURSTS.reduce((sum, { at }) => sum + bump(time, at - 60, 130, 200), 0)
    return {
      armRight: 140 * during(time, 200, 4300, 600),
      armLeft: 60 * during(time, 900, 4100, 500),
      heldRight: 24 * flicks,
      stretch: 1 + 0.015 * flicks,
      zoom: 1 - (1 - zoomFor(body.height + 230)) * during(time, 200, 4500, 600),
      props: Object.fromEntries(
        BURSTS.map(({ name, at, x, y }) => {
          const way = between(time, at, at + 850)
          const size = 1.1 * Math.sqrt(way)
          return [
            name,
            {
              x: x * 1.25,
              y: body.height + y,
              turn: 25 * way,
              width: size,
              stretch: size,
              opacity: way === 0 ? 0 : 1 - between(way, 0.5, 1)
            }
          ]
        })
      )
    }
  },
  beats: () => [
    { at: 0, expression: "thoughtful" },
    { at: 1100, expression: "surprised", look: "up" },
    { at: 2200, expression: "smile", look: "up" },
    { at: 3400, expression: "happy" }
  ],
  behind: () =>
    BURSTS.map(({ name, color }) => <TrickProp key={name} name={name} shapes={burst(color)} />)
} satisfies Trick

const DROPS = ["drop-1", "drop-2", "drop-3", "drop-4", "drop-5", "drop-6"]

/** A potion that starts to bubble when the wand stirs. */
export const potion = {
  duration: 4600,
  frame: (time, body) => {
    const pose = {
      armLeft: 92 * during(time, 200, 4300, 550),
      armRight: 70 * during(time, 700, 3700, 450),
      heldRight: 26 * Math.sin(time / 170) * during(time, 1000, 3300, 300),
      headTurn: -6 * during(time, 700, 3900, 400)
    }
    const hand = handAt(pose, body, "left")
    const shown = during(time, 250, 4300, 300)
    return {
      ...pose,
      zoom: 1 - 0.14 * during(time, 200, 4300, 500),
      props: {
        flask: {
          x: hand.x - 12,
          y: hand.y + 44,
          turn: 5 * Math.sin(time / 200) * during(time, 1200, 3600, 300),
          width: shown,
          stretch: shown,
          opacity: shown
        },
        ...Object.fromEntries(
          DROPS.map((name, index) => {
            const way = between(time, 1400 + index * 270, 2700 + index * 270)
            const size = 0.5 + 0.9 * way
            return [
              name,
              {
                x: hand.x - 12 + (18 + index * 3) * Math.sin(way * 8 + index),
                y: hand.y + 88 + 190 * way,
                width: size,
                stretch: size,
                opacity: way === 0 ? 0 : 1 - between(way, 0.75, 1)
              }
            ]
          })
        )
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 700, expression: "thoughtful", look: "aside" },
    { at: 2600, expression: "curious", look: "aside" },
    { at: 3700, expression: "wink" }
  ],
  front: () => (
    <>
      <TrickProp name="flask" shapes={FLASK} />
      <TrickProp name={DROPS} shapes={DROP} />
    </>
  )
} satisfies Trick

/** A tap with the pink umbrella, and there is a birthday cake. */
export const cake = {
  duration: 4600,
  frame: (time, body) => {
    const pose = {
      armLeft: 78 * during(time, 700, 4300, 450),
      armRight: 66 * during(time, 300, 2300, 400),
      heldRight: 22 * Math.sin(time / 90) * during(time, 800, 1500, 150)
    }
    const hand = handAt(pose, body, "left")
    const size = valueAt(
      [
        [1500, 0],
        [1720, 1.25],
        [1880, 0.95],
        [2000, 1.05],
        [4100, 1.05],
        [4400, 0]
      ],
      time
    )
    const at = { x: hand.x - 18, y: hand.y + 58 }
    return {
      ...pose,
      stretch: 1 + 0.02 * Math.sin(time / 110) * during(time, 2100, 3700, 300),
      props: {
        cake: { ...at, width: size, stretch: size, opacity: size > 0.02 ? 1 : 0 },
        ...twinkle(SPARKLES, time, 1600, at, 92)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "thoughtful" },
    { at: 900, expression: "curious", look: "aside" },
    { at: 1600, expression: "surprised", look: "aside" },
    { at: 2300, expression: "happy" }
  ],
  front: () => (
    <>
      <TrickProp name="cake" shapes={CAKE} />
      <TrickSparkles names={SPARKLES} />
    </>
  )
} satisfies Trick
