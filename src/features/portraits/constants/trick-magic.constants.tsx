import { TrickRabbit } from "@/features/portraits/components/TrickRabbit"
import { TrickSparkles } from "@/features/portraits/components/TrickSparkles"
import { TrickTopHat } from "@/features/portraits/components/TrickTopHat"
import { handAt, zoomFor } from "@/features/portraits/helpers/pose"
import { between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

const LIFTED: readonly Portrait["headwear"][] = [
  "beanie",
  "cap",
  "flatCap",
  "bucket",
  "fedora",
  "straw",
  "pirate",
  "horned",
  "dwarven",
  "wizard",
  "starry",
  "fez"
]

/** Whether the rabbit can sit under the hat that is worn. Otherwise it comes with a hat of its own. */
const hasLooseHat = ({ headwear }: Portrait) => LIFTED.includes(headwear)

/** Up with a little too much swing, a look around, and down again. */
const RISE = [
  [1300, 0],
  [1560, 1.12],
  [1740, 0.96],
  [1880, 1],
  [3150, 1],
  [3400, 0]
] as const

const SPARKLES = [
  { name: "sparkle-1", x: -78, y: 30 },
  { name: "sparkle-2", x: 74, y: 52 },
  { name: "sparkle-3", x: -56, y: 104 },
  { name: "sparkle-4", x: 60, y: 118 }
]

function sparkles(time: number, x: number, y: number): Record<string, PropPose> {
  return Object.fromEntries(
    SPARKLES.map((sparkle, index) => {
      const size = Math.max(
        bump(time, 1250 + index * 90, 220, 300),
        bump(time, 3450 + index * 70, 180, 260)
      )
      return [
        sparkle.name,
        { x: x + sparkle.x, y: y + sparkle.y, turn: 60 * size, width: size, stretch: size }
      ]
    })
  )
}

/** A rabbit comes out of the hat, winks and goes back in. */
export const magic = {
  duration: 4300,
  frame: (time, body) => {
    const rise = valueAt(RISE, time)
    const rabbit = {
      turn: 5 * bump(time, 2050, 200) - 5 * bump(time, 2500, 220),
      width: 0.7 + 0.3 * Math.min(1, rise),
      stretch: Math.max(0.001, rise),
      opacity: rise > 0.02 ? 1 : 0
    }
    const eye = {
      "rabbit-eye": { x: 12, y: 47, stretch: 1 - 0.85 * during(time, 2350, 2850, 110) }
    }
    const wave = during(time, 700, 3700, 350)

    if (hasLooseHat(body.portrait)) {
      const circles = Math.sin(time / 190) * during(time, 900, 3500, 300)
      const lifted = valueAt(
        [
          [850, 0],
          [1150, 26],
          [1560, 162],
          [1750, 150],
          [3100, 150],
          [3480, 0]
        ],
        time
      )
      const landed = bump(time, 3520, 60, 160)
      return {
        zoom: 1 - (1 - zoomFor(body.height + 175)) * during(time, 700, 4100, 500),
        // Both hands are up while the hat floats. No hand reaches the top of this head.
        armLeft: 118 * wave + 10 * circles,
        armRight: 118 * wave - 10 * circles,
        hatUp: lifted + 3 * Math.sin(time / 260) * between(lifted, 60, 100),
        hatTurn: 5 * Math.sin(time / 330) * between(lifted, 40, 100),
        stretch: 1 - 0.035 * landed,
        headUp: -4 * landed,
        props: {
          rabbit: {
            ...rabbit,
            x: 0,
            y: 26,
            width: rabbit.width * 0.85,
            stretch: rabbit.stretch * 0.85
          },
          ...eye,
          ...sparkles(time, 0, body.height - 50)
        }
      }
    }

    const shown = during(time, 420, 4100, 260)
    const pose = {
      armRight: 84 * during(time, 350, 4150, 380),
      armLeft: 100 * during(time, 850, 1700, 260) + 30 * during(time, 1700, 3900, 300),
      headTurn: 5 * during(time, 600, 3900, 350)
    }
    const hand = handAt(pose, body, "right")
    const jump = 1 + 0.12 * bump(time, 1330, 120, 160) - 0.1 * bump(time, 3420, 80, 160)
    // It lies on the open hand.
    const hat = {
      x: hand.x + 26,
      y: hand.y + 10,
      width: shown,
      stretch: shown * jump,
      opacity: shown
    }
    return {
      ...pose,
      props: {
        hat,
        rabbit: { ...rabbit, x: hat.x, y: hat.y + 50 },
        ...eye,
        ...sparkles(time, hat.x, hat.y + 40)
      }
    }
  },
  beats: (portrait) => {
    const look = hasLooseHat(portrait) ? "up" : "ahead"
    return [
      { at: 0, expression: "thoughtful" },
      { at: 700, expression: "curious", look, hatOff: false },
      { at: 1000, expression: "curious", look, hatOff: hasLooseHat(portrait) },
      { at: 1500, expression: "surprised", look, hatOff: hasLooseHat(portrait) },
      { at: 2100, expression: "happy", hatOff: hasLooseHat(portrait) },
      { at: 3440, expression: "wink" }
    ]
  },
  onHead: (portrait) => hasLooseHat(portrait) && <TrickRabbit />,
  front: (portrait) => (
    <>
      <TrickSparkles names={SPARKLES.map(({ name }) => name)} />
      {!hasLooseHat(portrait) && (
        <TrickTopHat>
          <TrickRabbit />
        </TrickTopHat>
      )}
    </>
  )
} satisfies Trick
