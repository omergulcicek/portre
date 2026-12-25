import { TrickHandkerchief } from "@/features/portraits/components/TrickHandkerchief"
import { handAt } from "@/features/portraits/helpers/pose"
import { bump, during, valueAt } from "@/features/portraits/helpers/track"
import type { Trick } from "@/features/portraits/types/trick.types"

const BEAT = 420
const START = 300

/** Leads a halay: steps to the side, kicks and a deep bend, with a handkerchief in the air. */
export const halay = {
  duration: 5000,
  frame: (time, body) => {
    const beat = (index: number) => bump(time, START + (index + 0.5) * BEAT, BEAT / 2)
    const dancing = during(time, 100, 4850, 350)
    const kick = { right: beat(2) + beat(7), left: beat(3) + beat(8) }
    const steps = { right: beat(0) + beat(5), left: beat(1) + beat(6) }
    const bend = bump(time, START + 4.6 * BEAT, 300, 330) + bump(time, START + 9.4 * BEAT, 250, 330)
    const pose = {
      x: valueAt(
        [
          [START, 0],
          [START + 2 * BEAT, 46],
          [START + 5 * BEAT, 46],
          [START + 7 * BEAT, -34],
          [4400, 0]
        ],
        time
      ),
      up: 12 * (steps.right + steps.left + kick.right + kick.left),
      legRight: 14 * steps.right + 32 * kick.right + 8 * bend,
      legLeft: 14 * steps.left + 32 * kick.left + 8 * bend,
      liftRight: 0.12 * steps.right + 0.12 * kick.right + 0.42 * bend,
      liftLeft: 0.12 * steps.left + 0.12 * kick.left + 0.42 * bend,
      armRight: dancing * (126 + 14 * Math.sin(((time - START) / BEAT) * Math.PI)),
      armLeft: 78 * dancing,
      turn: 4 * (kick.left - kick.right),
      pivot: 0,
      headTurn: 5 * Math.sin(((time - START) / BEAT) * Math.PI) * dancing
    }
    const hand = handAt(pose, body, "right")
    return {
      ...pose,
      props: {
        handkerchief: {
          ...hand,
          turn: 28 * Math.sin(((time - START) / BEAT) * Math.PI * 2 - 1) * dancing,
          opacity: during(time, 350, 4650, 180)
        }
      }
    }
  },
  beats: () => [
    { at: 0, expression: "smile" },
    { at: 700, expression: "happy" },
    { at: 2300, expression: "blissful" },
    { at: 2900, expression: "happy" }
  ],
  front: () => <TrickHandkerchief />
} satisfies Trick
