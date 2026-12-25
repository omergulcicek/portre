import { TrickConfetti } from "@/features/portraits/components/TrickConfetti"
import { between, during, valueAt } from "@/features/portraits/helpers/track"
import type { PropPose, Trick, TrickBody } from "@/features/portraits/types/trick.types"

const PIECES = Array.from({ length: 22 }, (_, index) => ({
  name: `confetti-${index}`,
  // Far apart, without two of them next to each other in a row.
  x: -225 + ((index * 97) % 450),
  from: 250 + ((index * 131) % 2100),
  sway: index % 2 === 0 ? 16 : -16
}))

function falling(time: number, { height }: TrickBody): Record<string, PropPose> {
  return Object.fromEntries(
    PIECES.map(({ name, x, from, sway }) => {
      const way = between(time, from, from + 1900)
      return [
        name,
        {
          x: x + sway * Math.sin(way * 9),
          y: (height + 60) * (1 - way) + 8,
          turn: way * sway * 30,
          width: 1.4,
          stretch: 0.5 + 0.9 * Math.abs(Math.cos(way * 11)),
          opacity: Math.min(between(way, 0, 0.12), 1 - between(way, 0.88, 1))
        }
      ]
    })
  )
}

/** A slow wave to the people, under falling confetti, and a small bow. */
export const royalWave = {
  duration: 4800,
  frame: (time, body) => {
    const waving = during(time, 300, 3500, 500)
    const bow = during(time, 3450, 4650, 420)
    return {
      armRight: 132 * waving + 13 * Math.sin(time / 230) * waving + 42 * bow,
      armLeft: 26 * waving + 42 * bow,
      headTurn: valueAt(
        [
          [300, 0],
          [1100, -7],
          [2000, 7],
          [2900, -5],
          [3450, 0]
        ],
        time
      ),
      headUp: -13 * bow,
      liftLeft: 0.12 * bow,
      liftRight: 0.12 * bow,
      props: falling(time, body)
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: 1300, expression: "blissful" },
    { at: 2500, expression: "smile" },
    { at: 3600, expression: "blissful" },
    { at: 4400, expression: "happy" }
  ],
  front: () => <TrickConfetti names={PIECES.map(({ name }) => name)} />
} satisfies Trick
