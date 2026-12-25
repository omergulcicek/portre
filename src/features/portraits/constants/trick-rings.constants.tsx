import { HeldItem } from "@/features/portraits/components/HeldItem"
import { TrickProp } from "@/features/portraits/components/TrickProp"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { BODY_LINE, BODY_SCALE } from "@/features/portraits/constants/body.constants"
import { HELD } from "@/features/portraits/constants/held.constants"
import { SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import {
  ARROW,
  LIGHT,
  RAYS,
  STRING,
  WAVE
} from "@/features/portraits/constants/trick-shapes.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { handAt, zoomFor } from "@/features/portraits/helpers/pose"
import { twinkle } from "@/features/portraits/helpers/props"
import { between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

/** You shall not pass: the staff goes up, shines, and hits the ground. */
export const whiteLight = {
  duration: 4400,
  frame: (time, body) => {
    const armRight = valueAt(
      [
        [200, 0],
        [1000, 78],
        [2100, 84],
        [2320, 30],
        [3300, 34],
        [4000, 0]
      ],
      time
    )
    const pose = {
      armRight,
      // The staff stays upright.
      heldRight: -armRight,
      armLeft: 80 * during(time, 1900, 3900, 350),
      headUp: 5 * during(time, 700, 2200, 300),
      stretch: 1 - 0.05 * bump(time, 2340, 90, 260)
    }
    const hand = handAt(pose, body, "right")
    const shine = Math.max(during(time, 800, 2300, 300) * 0.8, 1.5 * bump(time, 2360, 80, 1300))
    const wave = between(time, 2320, 3300)
    const top = { x: hand.x + 28, y: hand.y + 178 }
    return {
      ...pose,
      zoom: 1 - (1 - zoomFor(body.height + 90)) * during(time, 200, 4200, 500),
      props: {
        light: {
          ...top,
          turn: time / 12,
          width: shine,
          stretch: shine,
          opacity: Math.min(1, shine * 2)
        },
        wave: {
          x: 0,
          y: 4,
          width: 0.3 + 2 * wave,
          stretch: 0.3 + 2 * wave,
          opacity: time < 2320 ? 0 : 1 - wave
        }
      }
    }
  },
  beats: () => [
    { at: 0, expression: "thoughtful" },
    { at: 800, expression: "curious", look: "up" },
    { at: 2250, expression: "surprised" },
    { at: 3400, expression: "happy" }
  ],
  behind: () => <TrickProp name="wave" shapes={WAVE} />,
  front: () => <TrickProp name="light" shapes={LIGHT} />
} satisfies Trick

const VANISH_SPARKLES = ["sparkle-1", "sparkle-2", "sparkle-3", "sparkle-4", "sparkle-5"]

/** The ring goes up, and the one who has it is gone for a moment. */
export const vanish = {
  duration: 4600,
  frame: (time, body) => ({
    armRight: 128 * during(time, 250, 4200, 500),
    headTurn: 5 * during(time, 500, 1500, 300),
    fade: 0.92 * during(time, 1500, 3500, 350),
    props: {
      ...twinkle(VANISH_SPARKLES, time, 1500, { x: 0, y: body.height * 0.55 }, 120),
      ...twinkle(
        VANISH_SPARKLES.map((name) => `${name}-back`),
        time,
        3350,
        { x: 0, y: body.height * 0.55 },
        120
      )
    }
  }),
  beats: () => [
    { at: 0, expression: "curious", look: "aside" },
    { at: 1300, expression: "surprised" },
    { at: 3300, expression: "sheepish" },
    { at: 4000, expression: "happy" }
  ],
  front: () => (
    <TrickSparkles names={[...VANISH_SPARKLES, ...VANISH_SPARKLES.map((name) => `${name}-back`)]} />
  )
} satisfies Trick

const SHOTS = [1400, 2250, 3100]

/** Three arrows, one right after the other. */
export const archery = {
  duration: 4400,
  frame: (time, body) => {
    const aim = during(time, 200, 4100, 550)
    const reach = Math.max(...SHOTS.map((shot) => during(time, shot - 620, shot + 300, 240)))
    const pose = {
      armLeft: 90 * aim,
      heldLeft: -90 * aim,
      armRight: -88 * reach,
      headTurn: -6 * aim,
      x: 52 * aim
    }
    const bow = handAt(pose, body, "left")
    const string = bow.x + 3 * BODY_SCALE
    const pull = Math.max(
      ...SHOTS.map((shot) => (time > shot ? 0 : between(time, shot - 340, shot - 60)))
    )
    // The straight arm gets this far across the body.
    const room = Math.max(40, body.shoulder.x - body.arm + pose.x - string)
    const next = SHOTS.find((shot) => shot + 420 > time) ?? 0
    const flown = Math.max(0, time - next)
    return {
      ...pose,
      pulled: pull > 0 ? 1 : 0,
      zoom: 1 - 0.24 * aim,
      props: {
        string: { x: string, y: bow.y, width: (room * pull) / 100, opacity: pull > 0 ? 1 : 0 },
        arrow: {
          x: string + room * pull - flown * 1.5,
          y: bow.y,
          opacity: pull > 0 ? 1 : flown > 0 ? 1 - between(flown, 120, 330) : 0
        }
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm", look: "aside" },
    { at: 1400, expression: "wink" },
    { at: 1900, expression: "calm", look: "aside" },
    { at: 3300, expression: "happy" }
  ],
  front: () => (
    <>
      <TrickProp name="string" shapes={STRING} />
      <TrickProp name="arrow" shapes={ARROW} />
    </>
  )
} satisfies Trick

const CLASH = 900
const SHOUT = { from: 950, to: 3500 }

/** Lines beside the mouth, for the right side. */
const SHOUTS: readonly Shape[] = [{ d: "M0 -26L30 -44M6 0H42M0 26L30 44", strokeWidth: 8 }]

/** Swings both axes together, holds them crossed in front of the chest, and shouts. */
export const warCry = {
  duration: 4700,
  frame: (time, body) => {
    const arm = valueAt(
      [
        [100, 0],
        [500, 58],
        [CLASH, 14],
        [3600, 14],
        [4000, 44],
        [4600, 0]
      ],
      time
    )
    const crossed = valueAt(
      [
        [450, 0],
        [CLASH, 1],
        [3600, 1],
        [4050, 0]
      ],
      time
    )
    const shout = during(time, SHOUT.from, SHOUT.to, 180)
    const clash = bump(time, CLASH + 30, 60, 240)
    const wave = Math.sin(time / 90)
    const pose = {
      armLeft: arm,
      armRight: arm,
      legLeft: 9 * during(time, 300, 4300, 400),
      legRight: 9 * during(time, 300, 4300, 400),
      stretch: 1 - 0.05 * clash
    }
    const size = 1 + 0.35 * crossed
    const turn = 125 * crossed - arm * (1 - crossed)
    // The hands slide down to the end of the handles, or the axes would be too short to cross.
    const slide = 12 * BODY_SCALE * size * crossed
    const along = ((turn + HELD.battleAxe.tilt) * Math.PI) / 180
    const inHands = time > 250 && time < 4350 ? 1 : 0
    const axe = (side: "left" | "right") => {
      const hand = handAt(pose, body, side)
      const sign = side === "left" ? -1 : 1
      return {
        x: hand.x - sign * Math.sin(along) * slide,
        y: hand.y - Math.cos(along) * slide,
        turn: sign * turn,
        width: size,
        stretch: size,
        opacity: inHands
      }
    }
    const mouth = feetLine(body.portrait.height) - 250
    const sound = (side: 1 | -1) => ({
      x: side * (150 + 8 * wave),
      y: mouth,
      width: side,
      opacity: shout
    })
    return {
      ...pose,
      empty: inHands,
      headUp: 5 * shout,
      headTurn: 3 * Math.sin(time / 260) * shout,
      zoom: 1 - 0.08 * during(time, 200, 4500, 500),
      props: {
        "axe-left": axe("left"),
        "axe-right": axe("right"),
        "fist-left": { ...handAt(pose, body, "left"), opacity: inHands },
        "fist-right": { ...handAt(pose, body, "right"), opacity: inHands },
        "shout-left": sound(-1),
        "shout-right": sound(1)
      }
    }
  },
  beats: () => [
    { at: 0, expression: "calm" },
    { at: 350, expression: "thoughtful", look: "ahead" },
    { at: SHOUT.from - 100, expression: "roaring" },
    { at: SHOUT.to, expression: "happy" }
  ],
  front: ({ skin }) => (
    <>
      {(["left", "right"] as const).map((side) => (
        <g key={side} data-prop={`axe-${side}`} opacity="0">
          <g
            {...BODY_LINE}
            transform={`scale(${side === "left" ? -BODY_SCALE : BODY_SCALE} ${BODY_SCALE})`}
          >
            <HeldItem name="battleAxe" />
          </g>
        </g>
      ))}
      {["fist-left", "fist-right"].map((name) => (
        <g key={name} data-prop={name} opacity="0">
          <circle
            {...BODY_LINE}
            r="3.2"
            transform={`scale(${BODY_SCALE})`}
            fill={SKIN_TONES[skin].base}
          />
        </g>
      ))}
      <TrickProp name={["shout-left", "shout-right"]} shapes={SHOUTS} />
    </>
  )
} satisfies Trick

const STARS = ["star-1", "star-2", "star-3", "star-4", "star-5", "star-6"]

/** She rises a little, and the light comes from behind her. */
export const radiance = {
  duration: 4800,
  frame: (time, body) => {
    const glow = during(time, 400, 4500, 900)
    const props: Record<string, PropPose> = {
      rays: {
        x: 0,
        y: body.height * 0.62,
        turn: time / 60,
        width: 0.4 + 0.6 * glow,
        stretch: 0.4 + 0.6 * glow,
        opacity: 0.85 * glow
      }
    }
    return {
      up: (24 + 5 * Math.sin(time / 300)) * glow,
      armLeft: 62 * glow,
      armRight: 62 * glow,
      zoom: 1 - 0.1 * glow,
      props: {
        ...props,
        ...twinkle(STARS, time, 1600, { x: 0, y: body.height * 0.6 }, 170),
        ...twinkle(
          STARS.map((name) => `${name}-late`),
          time,
          2900,
          { x: 0, y: body.height * 0.5 },
          150
        )
      }
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: 700, expression: "blissful" },
    { at: 3000, expression: "calm" },
    { at: 4000, expression: "smile" }
  ],
  behind: () => <TrickProp name="rays" shapes={RAYS} />,
  front: () => <TrickSparkles names={[...STARS, ...STARS.map((name) => `${name}-late`)]} />
} satisfies Trick
