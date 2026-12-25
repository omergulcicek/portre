import { TrickProp } from "@/features/portraits/components/TrickProp"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { between, during, valueAt } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

const WINK = 2250
/** The frame ends up right below the eyes, and the smile fits between the lenses. */
const DOWN = 20

const COLORS = ["#f6bf45", "#f277a6", "#ffffff", "#3cc4bd", "#b48be6"]

const STAR = "M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z"
const star = (color: string): readonly Shape[] => [{ d: STAR, fill: color, strokeWidth: 5 }]

/** Where each one drifts to, from the middle of the face with y up, and how big it gets. */
const SPARKLES: readonly { x: number; y: number; size: number }[] = [
  { x: -132, y: 62, size: 1.15 },
  { x: 128, y: 74, size: 1 },
  { x: -148, y: -18, size: 0.7 },
  { x: 150, y: 6, size: 1.1 },
  { x: -112, y: 112, size: 0.65 },
  { x: 104, y: 122, size: 0.7 },
  { x: -118, y: -72, size: 1.05 },
  { x: 124, y: -66, size: 0.8 },
  { x: -160, y: 24, size: 0.55 },
  { x: 160, y: 50, size: 0.55 },
  { x: -92, y: -118, size: 0.6 },
  { x: 100, y: -120, size: 1 },
  { x: -152, y: -108, size: 0.75 },
  { x: 156, y: -112, size: 0.55 },
  { x: -52, y: 142, size: 0.8 },
  { x: 48, y: 146, size: 0.55 }
]

const nameOf = (index: number) => `evening-${index}`

/** They burst out from behind the head with the wink, and then float and twinkle. */
function sparkles(time: number, middle: number): Record<string, PropPose> {
  return Object.fromEntries(
    SPARKLES.map(({ x, y, size }, index) => {
      const start = WINK + 120 + (index % 4) * 90
      const out = 1 - (1 - between(time, start, start + 750)) ** 3
      const end = 4250 + (index % 5) * 130
      const shown = during(time, start, end, 260)
      const scale = size * shown * (1 + 0.22 * Math.sin(time / 170 + index * 1.9))
      const reach = 0.35 + 0.65 * out
      return [
        nameOf(index),
        {
          x: x * reach + 5 * Math.sin(time / 420 + index),
          y: middle + y * reach + 14 * between(time, start, end),
          turn: 14 * Math.sin(time / 380 + index * 2),
          width: scale,
          stretch: scale,
          opacity: Math.min(1, shown * 2)
        }
      ]
    })
  )
}

/** Looks over the glasses, winks, and everything sparkles. */
export const goodEvening = {
  duration: 5200,
  frame: (time, body) => {
    return {
      headTurn: valueAt(
        [
          [250, 0],
          [1300, -5],
          [WINK - 100, -5],
          [WINK + 450, 7],
          [3350, 7],
          [4500, 0]
        ],
        time
      ),
      headUp: -5 * during(time, 300, 4400, 900),
      glassesDown:
        DOWN *
        valueAt(
          [
            [450, 0],
            [1450, 1],
            [3500, 1],
            [4250, 0]
          ],
          time
        ),
      props: sparkles(time, feetLine(body.portrait.height) - 197)
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: 650, expression: "overGlasses", look: "up" },
    { at: WINK, expression: "overGlassesWink", look: "up" },
    { at: 3250, expression: "overGlasses", look: "up" },
    { at: 3850, expression: "smile" }
  ],
  behind: () =>
    SPARKLES.map((_, index) => (
      <TrickProp
        key={index}
        name={nameOf(index)}
        shapes={star(COLORS[index % COLORS.length] ?? "#ffffff")}
      />
    ))
} satisfies Trick
