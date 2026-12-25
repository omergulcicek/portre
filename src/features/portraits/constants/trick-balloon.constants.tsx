import { STRING, TrickBalloon } from "@/features/portraits/components/TrickBalloon"
import { handAt, zoomFor } from "@/features/portraits/helpers/pose"
import { between, bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Pose, Trick, TrickBody } from "@/features/portraits/types/trick.types"

const CATCH = 900
const LIFT = 1250
const POP = 3300
const LAND = 3620
const HIGH = 62

function pose(time: number): Partial<Pose> {
  const flying = during(time, LIFT, POP + 200, 350)
  const swing = Math.sin((time - LIFT) / 260) * flying
  // Up like a balloon, down like a stone.
  const up =
    time < POP
      ? valueAt(
          [
            [LIFT, 0],
            [2500, HIGH - 8],
            [POP, HIGH]
          ],
          time
        )
      : HIGH * (1 - between(time, POP + 60, LAND) ** 2)
  const crash = bump(time, LAND + 60, 60, 260)
  const kick = bump(time, POP + 160, 160, 170)
  return {
    up,
    x: 10 * swing,
    turn: 5 * swing,
    pivot: 0.8,
    armRight: valueAt(
      [
        [250, 0],
        [CATCH, 136],
        [POP, 140],
        [POP + 150, 125],
        [LAND, 100],
        [LAND + 500, 0]
      ],
      time
    ),
    armLeft: 24 * flying + 12 * swing + 90 * kick + 45 * crash,
    legLeft: 9 * flying + 12 * swing + 16 * kick + 10 * crash,
    legRight: 9 * flying - 12 * swing + 16 * kick + 10 * crash,
    liftLeft: 0.4 * crash + 0.06 * flying,
    liftRight: 0.4 * crash + 0.06 * flying,
    stretch: 1 + 0.03 * flying - 0.08 * crash + 0.025 * bump(time, LAND + 380, 180),
    headUp: -7 * crash,
    headTurn: valueAt(
      [
        [LAND + 300, 0],
        [LAND + 520, 4],
        [LAND + 800, -4],
        [LAND + 1050, 0]
      ],
      time
    )
  }
}

function balloon(time: number, body: TrickBody) {
  const hand = handAt(pose(Math.max(time, CATCH)), body, "right")
  const down = valueAt(
    [
      [0, 1],
      [CATCH, 0]
    ],
    time
  )
  return {
    x: hand.x + 46 * Math.sin(time / 240) * down,
    y: hand.y + 150 * down,
    // It wants to go straight up, whatever the hand does.
    turn: 5 + 4 * Math.sin(time / 380),
    opacity: time < POP ? between(time, 0, 350) : 0
  }
}

/** A balloon comes down, takes the character up, and pops. */
export const balloonRide = {
  duration: 5000,
  frame: (time, body) => {
    const held = balloon(Math.min(time, POP), body)
    const burst = between(time, POP, POP + 260)
    return {
      ...pose(time),
      zoom:
        1 -
        (1 - zoomFor(body.shoulder.y + body.arm + STRING + 112 + HIGH)) *
          during(time, 0, 4500, 500),
      props: {
        balloon: balloon(time, body),
        burst: {
          x: held.x + 12,
          y: held.y + STRING + 58,
          width: 0.7 + 0.6 * burst,
          stretch: 0.7 + 0.6 * burst,
          opacity: time < POP ? 0 : 1 - burst ** 2
        }
      }
    }
  },
  beats: () => [
    { at: 0, expression: "curious", look: "up" },
    { at: 1000, expression: "smile", look: "up" },
    { at: 1500, expression: "happy" },
    { at: POP, expression: "startled", look: "up" },
    { at: LAND, expression: "dizzy" },
    { at: 4600, expression: "calm" }
  ],
  behind: () => <TrickBalloon />
} satisfies Trick
