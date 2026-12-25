import { TrickProp } from "@/features/portraits/components/TrickProp"
import { during, valueAt } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { Trick } from "@/features/portraits/types/trick.types"

const CLIP = "trick-tongue-mouth"

/** Everything below the mustache, so the tongue slides out from under it. */
const BELOW_MUSTACHE = "M-48 147C-30 155 -10 155 0 145C10 155 30 155 48 147V300H-48Z"

/** It turns around its root at 0,0. What is above that stays in the mouth. */
const TONGUE: readonly Shape[] = [
  {
    d: "M-17 -40L-18 9C-18 23 -11 31 0 31C11 31 18 23 18 9L17 -40Z",
    fill: "#f58a8f"
  },
  { d: "M0 -12Q1.5 2 0 13", stroke: "#d3646f", strokeWidth: 5 }
]

/** From the root down to the tip, with its outline. */
const LENGTH = 41

/** The face of the famous photo: wide eyes, and the tongue down to the chin. */
export const tongueOut = {
  duration: 4400,
  frame: (time) => {
    const out = valueAt(
      [
        [900, 0],
        [1110, 1.12],
        [1270, 0.95],
        [1400, 1],
        [3050, 1],
        [3150, 1.06],
        [3370, 0]
      ],
      time
    )
    const wiggle = Math.sin((time - 1650) / 105) * during(time, 1650, 2750, 220)
    const tilt = during(time, 950, 3450, 350)
    const crouch = during(time, 450, 1050, 260)
    return {
      headTurn: 6 * tilt - 1.5 * wiggle,
      headUp: 5 * tilt - 5 * crouch,
      props: {
        tongue: {
          x: 0,
          y: -150 + LENGTH * (1 - out),
          turn: 9 * wiggle,
          opacity: out > 0 ? 1 : 0
        }
      }
    }
  },
  beats: () => [
    { at: 0, expression: "smile", look: "aside" },
    { at: 800, expression: "tongueOut" },
    { at: 3250, expression: "wink" },
    { at: 3950, expression: "happy" }
  ],
  onHead: () => (
    <>
      <clipPath id={CLIP}>
        <path d={BELOW_MUSTACHE} />
      </clipPath>
      <g clipPath={`url(#${CLIP})`}>
        <TrickProp name="tongue" shapes={TONGUE} />
      </g>
    </>
  )
} satisfies Trick
