import { TrickCopy } from "@/features/portraits/components/TrickCopy"
import { TrickHelmet } from "@/features/portraits/components/TrickHelmet"
import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { TrickSuit } from "@/features/portraits/components/TrickSuit"
import { BODY_SCALE, SHOULDERS } from "@/features/portraits/constants/body.constants"
import {
  AURA,
  BOLT,
  CLOUD,
  FLAME,
  magicLight,
  MANDALA,
  MUZZLE,
  REACTOR,
  RIPPLE,
  SEAM,
  SPARK
} from "@/features/portraits/constants/trick-shapes.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt, zoomFor } from "@/features/portraits/helpers/pose"
import { twinkle } from "@/features/portraits/helpers/props"
import { arc, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

const SPARKS = ["spark-1", "spark-2", "spark-3", "spark-4", "spark-5", "spark-6"]

/** Electricity that jumps from place to place around the body. */
function sparks(time: number, height: number, strength: number): Record<string, PropPose> {
  return Object.fromEntries(
    SPARKS.map((name, index) => {
      const jump = Math.floor(time / 130 + index / 2) + index * 7
      const side = index % 2 === 0 ? -1 : 1
      return [
        name,
        {
          x: side * (105 + ((jump * 37) % 55)),
          y: 60 + ((jump * 83) % (height * 0.75)),
          turn: (jump * 67) % 180,
          opacity: jump % 3 === 0 ? 0 : strength
        }
      ]
    })
  )
}

const STRIKES = [1500, 2150, 2800]

/** The hammer goes up, and the lightning comes down into it. */
export const thunder = {
  duration: 4600,
  frame: (time, body) => {
    const strike = Math.max(...STRIKES.map((at) => bump(time, at, 50, 330)))
    const pose = {
      armRight: 164 * during(time, 200, 4300, 650),
      armLeft: 40 * during(time, 1200, 3700, 350),
      stretch: 1 - 0.03 * strike
    }
    const hand = handAt(pose, body, "right")
    const above = hand.y + 118
    const gathered = during(time, 500, 3900, 500)
    return {
      ...pose,
      zoom:
        1 - (1 - zoomFor(Math.max(above + 215, body.height + 200))) * during(time, 200, 4400, 550),
      props: {
        cloud: {
          x: hand.x - 50,
          y: above + 160,
          width: 0.6 + 0.4 * gathered,
          stretch: 0.6 + 0.4 * gathered,
          opacity: gathered
        },
        bolt: { x: hand.x + 14, y: above - 4, stretch: 0.96, opacity: Math.min(1, strike * 1.6) },
        ...sparks(time, body.height, during(time, 1500, 3700, 150))
      }
    }
  },
  beats: () => [
    { at: 0, expression: "thoughtful", look: "up" },
    { at: 1450, expression: "startled" },
    { at: 2300, expression: "surprised", look: "up" },
    { at: 3300, expression: "happy" }
  ],
  behind: () => <TrickProp name="cloud" shapes={CLOUD} />,
  front: () => (
    <>
      <TrickProp name="bolt" shapes={BOLT} />
      <TrickProp name={SPARKS} shapes={SPARK} />
    </>
  )
} satisfies Trick

/** Not quite steady on his feet, a swing of the blade, and the hat comes off. */
export const swagger = {
  duration: 4700,
  frame: (time, body) => {
    const sway = Math.sin(time / 300) * during(time, 200, 3000, 400)
    const salute = during(time, 3000, 4400, 380)
    return {
      x: 26 * sway,
      turn: 7 * sway,
      pivot: 0,
      legLeft: 9 * Math.max(0, sway),
      legRight: 9 * Math.max(0, -sway),
      headTurn: -9 * sway,
      armRight: 62 * during(time, 300, 3000, 450) + 22 * sway + 30 * salute,
      heldRight: 40 * Math.sin(time / 210) * during(time, 800, 2800, 300),
      armLeft: 46 * during(time, 300, 3000, 450) - 22 * sway + 122 * salute,
      hatUp: 62 * salute,
      hatTurn: -9 * salute,
      headUp: -6 * salute,
      zoom: 1 - (1 - zoomFor(body.height + 70)) * during(time, 2800, 4600, 400)
    }
  },
  beats: () => [
    { at: 0, expression: "sheepish" },
    { at: 1000, expression: "curious", look: "aside" },
    { at: 2100, expression: "blissful" },
    { at: 3100, expression: "wink", hatOff: true },
    { at: 3700, expression: "happy", hatOff: true },
    { at: 4400, expression: "happy" }
  ]
} satisfies Trick

/** First one side, then the other, and then both at once. */
const SHOTS = {
  left: [900, 1080, 1260, 2350, 2530, 2710, 2890],
  right: [1600, 1780, 1960, 2350, 2530, 2710, 2890]
}

/** Shoots to both sides. */
export const crossfire = {
  duration: 4600,
  frame: (time, body) => {
    const aim = during(time, 250, 3900, 450)
    const cool = during(time, 3200, 4400, 350)
    const kick = (side: "left" | "right") =>
      Math.max(...SHOTS[side].map((at) => bump(time, at + 25, 25, 120)))
    const pose = {
      armLeft: 78 * aim + 10 * kick("left"),
      armRight: 78 * aim + 10 * kick("right") + 66 * cool * aim,
      legLeft: 10 * aim,
      legRight: 10 * aim
    }
    const flash = (side: "left" | "right", arm: number): PropPose => {
      const sign = side === "left" ? -1 : 1
      const hand = handAt(pose, body, side)
      const angle = (arm * Math.PI) / 180
      const since = time - (SHOTS[side].filter((at) => time >= at).at(-1) ?? -Infinity)
      const size = since < 130 ? 1 + 0.4 * arc(since / 130) : 0
      // The barrel is as long as this, and lies a little above the hand.
      return {
        x: hand.x + sign * (70 * Math.sin(angle) + 18 * Math.cos(angle)),
        y: hand.y - 70 * Math.cos(angle) + 18 * Math.sin(angle),
        turn: sign * (90 - arm),
        width: sign * size,
        stretch: size,
        opacity: size > 0 ? 1 : 0
      }
    }
    return {
      ...pose,
      zoom: 1 - 0.24 * during(time, 150, 4500, 500),
      props: {
        "muzzle-left": flash("left", pose.armLeft),
        "muzzle-right": flash("right", pose.armRight)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 600, expression: "angry" },
    { at: 2300, expression: "roaring" },
    { at: 3150, expression: "smile" },
    { at: 3600, expression: "wink" }
  ],
  front: () => <TrickProp name={["muzzle-left", "muzzle-right"]} shapes={MUZZLE} />
} satisfies Trick

const WISPS = ["wisp-1", "wisp-2", "wisp-3", "wisp-4", "wisp-5", "wisp-6", "wisp-7", "wisp-8"]

/** She gets angry and slowly floats up, and red and pink light turns around her. */
export const chaosMagic = {
  duration: 7600,
  frame: (time, body) => {
    const slowly = (from: number, high: number, leave: number, to: number) =>
      valueAt(
        [
          [from, 0],
          [high, 1],
          [leave, 1],
          [to, 0]
        ],
        time
      )
    // First the hands open, and then the ground lets go of her.
    const cast = slowly(600, 3000, 5500, 7100)
    const rise = slowly(1300, 4000, 5300, 7000)
    const glow = slowly(1700, 3700, 5300, 6700)
    const pulse = 1 + 0.08 * Math.sin(time / 170)
    const up = (84 + 9 * Math.sin(time / 420)) * rise
    const middle = up + body.height * 0.5
    return {
      up,
      armLeft: 58 * cast + 8 * Math.sin(time / 420) * cast,
      armRight: 58 * cast + 8 * Math.sin(time / 420) * cast,
      heldLeft: -58 * cast,
      heldRight: -58 * cast,
      legLeft: 5 * rise,
      legRight: 5 * rise,
      headUp: 4 * glow,
      zoom: 1 - 0.26 * slowly(300, 2600, 5700, 7300),
      props: {
        aura: {
          x: 0,
          y: middle,
          turn: time / 40,
          width: glow * pulse,
          stretch: glow * pulse,
          opacity: glow
        },
        ripple: {
          x: 0,
          y: 4,
          width: 0.6 + 0.5 * glow * pulse,
          stretch: 0.6 + 0.5 * glow,
          opacity: glow
        },
        ...Object.fromEntries(
          WISPS.map((name, index) => {
            const angle = time / 620 + (index / WISPS.length) * Math.PI * 2
            const size = (0.75 + 0.35 * Math.sin(time / 200 + index * 2)) * glow
            return [
              name,
              {
                x: Math.cos(angle) * 250 * glow,
                y: middle + Math.sin(angle) * 215 * glow,
                turn: 20 * Math.sin(time / 240 + index),
                width: size,
                stretch: size,
                opacity: glow
              }
            ]
          })
        )
      }
    }
  },
  beats: () => [
    { at: 0, expression: "angry" },
    { at: 3500, expression: "roaring" },
    { at: 5000, expression: "angry" },
    { at: 6500, expression: "smile" }
  ],
  behind: () => (
    <>
      <TrickProp name="aura" shapes={AURA} />
      <TrickProp name="ripple" shapes={RIPPLE} />
      <TrickProp
        name={WISPS.filter((_, index) => index % 2 === 0)}
        shapes={magicLight("#e0304f")}
      />
      <TrickProp
        name={WISPS.filter((_, index) => index % 2 === 1)}
        shapes={magicLight("#ff6fa3")}
      />
    </>
  )
} satisfies Trick

const FLASHES = ["flash-1", "flash-2", "flash-3", "flash-4", "flash-5", "flash-6"]

/** The suit grows out of the light in his chest, piece by piece. Then he takes off, and it goes back. */
export const flight = {
  duration: 8200,
  frame: (time, body) => {
    const piece = (on: number, closed: number, open: number, off: number) =>
      valueAt(
        [
          [on, 0],
          [closed, 1],
          [open, 1],
          [off, 0]
        ],
        time
      )
    const light = piece(250, 600, 7650, 7950)
    const chest = piece(650, 1450, 7100, 7700)
    const arms = piece(1250, 2350, 6700, 7300)
    const legs = piece(1500, 2700, 6700, 7300)
    const helmet = piece(2500, 3200, 6450, 6850)
    const plate = piece(3200, 3520, 6250, 6500)
    const air = piece(4050, 4800, 5250, 6050)
    const flying = during(time, 3900, 6100, 220)
    const flicker = 1 + 0.2 * Math.sin(time / 28)
    const flame = { y: 4, width: flying, stretch: flying * flicker, opacity: flying }
    const { half, height } = body
    const chestAt = body.shoulder.y - 32
    // From above the joint to below the hand, and from the belt to below the soles.
    const armTop = body.shoulder.y + 22
    const armLong = body.arm + 54
    const legTop = body.leg + 16
    const legLong = legTop + 9
    const arm = (side: 1 | -1): PropPose => ({
      x: side * (half - 18),
      y: armTop,
      width: side * 1.4,
      stretch: (arms * armLong) / 100
    })
    const seam = (grown: number, x: number, y: number, width: number): PropPose => ({
      x,
      y,
      width: width / 100,
      opacity: Math.min(1, arc(grown) * 6)
    })
    return {
      up: 175 * air + 8 * Math.sin(time / 150) * air,
      x: 30 * Math.sin(time / 420) * air,
      turn: 9 * Math.sin(time / 420) * air,
      armLeft: 24 * flying,
      armRight: 24 * flying,
      stretch: 1 - 0.06 * bump(time, 3900, 200, 160) - 0.05 * bump(time, 6110, 70, 240),
      zoom: 1 - (1 - zoomFor(height + 215)) * during(time, 3400, 6500, 700),
      props: {
        "suit-chest": {
          x: 0,
          y: chestAt,
          width: (chest * (half + 4)) / 100,
          // Down to the belt, and up over the collar.
          stretch: (chest * Math.max(76, chestAt - body.leg + 4)) / 100
        },
        "suit-arm-left": arm(-1),
        "suit-arm-right": arm(1),
        "suit-legs": {
          x: 0,
          y: legTop,
          width: (half + 26) / 100,
          stretch: (legs * legLong) / 100
        },
        "seam-arm-left": seam(arms, -half, armTop - arms * armLong, 15),
        "seam-arm-right": seam(arms, half, armTop - arms * armLong, 15),
        "seam-legs": seam(legs, 0, legTop - legs * legLong, half),
        "suit-helmet": { x: 0, y: -204, stretch: helmet * 2.5 },
        "suit-plate": { x: 0, y: -2, stretch: plate, opacity: plate > 0 ? 1 : 0 },
        "suit-eyes": { x: 0, y: 0, opacity: piece(3560, 3680, 6150, 6250) },
        reactor: {
          x: 0,
          y: 0,
          width: light + 0.25 * bump(time, 600, 200, 300),
          stretch: light + 0.25 * bump(time, 600, 200, 300),
          opacity: light
        },
        "flame-left": { x: -half / 2, ...flame },
        "flame-right": { x: half / 2, ...flame },
        ...twinkle(FLASHES, time, 3500, { x: 0, y: height * 0.55 }, 125)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "wink" },
    { at: 600, expression: "calm" },
    { at: 1500, expression: "curious" },
    { at: 6250, expression: "happy" }
  ],
  overBody: (portrait) => (
    <TrickSuit
      portrait={{
        ...portrait,
        clothes: "tactical",
        clothesColor: "red",
        bottomsColor: "red",
        shoes: "boots",
        shoesColor: "red"
      }}
      holding={{ left: "gauntlet", right: "gauntlet" }}
    />
  ),
  onHead: () => <TrickHelmet />,
  onBody: (portrait) => (
    <g transform={`translate(200 ${feetLine(portrait.height)})`}>
      <TrickProp name={["flame-left", "flame-right"]} shapes={FLAME} />
      <TrickProp name={["seam-arm-left", "seam-arm-right", "seam-legs"]} shapes={SEAM} />
      <g transform={`translate(0 ${62 - SHOULDERS[portrait.height] * BODY_SCALE})`}>
        <TrickProp name="reactor" shapes={REACTOR} />
      </g>
    </g>
  ),
  front: () => <TrickSparkles names={FLASHES} />
} satisfies Trick

/** A shield of light in front of each hand. */
export const mandalas = {
  duration: 4700,
  frame: (time, body) => {
    const cast = during(time, 250, 4300, 600)
    const pose = {
      armLeft: 84 * cast + 12 * Math.sin(time / 420) * cast,
      armRight: 84 * cast - 12 * Math.sin(time / 420) * cast,
      up: (16 + 4 * Math.sin(time / 260)) * during(time, 1200, 3900, 600)
    }
    const size = valueAt(
      [
        [700, 0],
        [1250, 1.08],
        [1450, 1],
        [3800, 1],
        [4250, 0]
      ],
      time
    )
    const shield = (side: "left" | "right") => ({
      ...handAt(pose, body, side),
      turn: (side === "left" ? -1 : 1) * (time / 11),
      width: size,
      stretch: size,
      opacity: Math.min(1, size * 2)
    })
    return {
      ...pose,
      zoom: 1 - 0.24 * cast,
      props: { "mandala-left": shield("left"), "mandala-right": shield("right") }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 700, expression: "thoughtful" },
    { at: 2200, expression: "calm" },
    { at: 3700, expression: "smile" }
  ],
  front: () => <TrickProp name={["mandala-left", "mandala-right"]} shapes={MANDALA} />
} satisfies Trick

/** Suddenly there are three of him, and only one is real. */
export const illusion = {
  duration: 4600,
  frame: (time, body) => {
    const split = during(time, 900, 3800, 550)
    const armRight = 62 * during(time, 250, 4200, 500)
    const flicker = 0.7 + 0.1 * Math.sin(time / 70)
    const copy = (side: 1 | -1) => ({
      x: side * 175 * split,
      y: 14 * split,
      opacity: flicker * split
    })
    return {
      armRight,
      heldRight: -armRight,
      headTurn: 5 * Math.sin(time / 480) * split,
      zoom: 1 - 0.32 * during(time, 700, 4000, 600),
      props: {
        "copy-left": copy(-1),
        "copy-right": copy(1),
        ...twinkle(FLASHES, time, 850, { x: 0, y: body.height * 0.5 }, 150)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: 900, expression: "curious", look: "aside" },
    { at: 2300, expression: "wink" },
    { at: 3000, expression: "happy" }
  ],
  behind: (portrait) => (
    <>
      <TrickCopy name="copy-left" portrait={portrait} />
      <TrickCopy name="copy-right" portrait={portrait} />
    </>
  ),
  front: () => <TrickSparkles names={FLASHES} />
} satisfies Trick
