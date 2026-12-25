import { between } from "@/features/portraits/helpers/track"
import type { Shape } from "@/features/portraits/types/shape.types"
import type { PropPose, TrickBody } from "@/features/portraits/types/trick.types"

/** What everybody who sings on the stage needs. */
const BLACK = "#3a3442"
export const MICROPHONE_STEEL = "#c9ced8"

/** The hand holds it at 0,0. The pole is a prop of its own, as long as the way to the ground. */
export const MICROPHONE: readonly Shape[] = [
  { d: "M-9 -38H9L7 34H-7Z", fill: BLACK },
  { d: "M-17 -54A17 18 0 1 1 17 -54Q17 -42 9 -38H-9Q-17 -42 -17 -54Z", fill: BLACK },
  { d: "M-16 -52H16", stroke: MICROPHONE_STEEL, strokeWidth: 5 },
  { d: "M-7 -64Q-3 -68 3 -67", stroke: MICROPHONE_STEEL, strokeWidth: 4 }
]

/** Fingers around the microphone. */
export const grip = (skin: string): readonly Shape[] => [
  {
    d: "M-14 -17H12Q21 -16 20 -7Q23 -2 20 4Q21 12 14 17H-12Q-21 14 -20 0Q-20 -13 -14 -17Z",
    fill: skin
  },
  { d: "M19 -6H-3M19 5H-3", strokeWidth: 4.5 }
]

/** The light of a spot on the floor. */
export const POOL: readonly Shape[] = [
  { d: "M-215 0A215 34 0 1 0 215 0A215 34 0 1 0 -215 0Z", fill: "#ffffff77", stroke: "none" },
  { d: "M-160 0A160 23 0 1 0 160 0A160 23 0 1 0 -160 0Z", fill: "#ffffff88", stroke: "none" }
]

export const NOTE: readonly Shape[] = [
  { d: "M8 16V-34Q12 -20 28 -16", strokeWidth: 6 },
  { d: "M-14 18A11 9 0 1 0 8 18A11 9 0 1 0 -14 18Z", fill: "#fdfbf7" }
]

export const NOTES = ["note-1", "note-2", "note-3", "note-4"]
/** They rise from the mouth to both sides from this moment on. */
export const notesFrom = (time: number, body: TrickBody, start: number): Record<string, PropPose> =>
  Object.fromEntries(
    NOTES.map((name, index) => {
      const risen = between(time, start + index * 380, start + 1300 + index * 380)
      const side = index % 2 === 0 ? -1 : 1
      return [
        name,
        {
          x: side * (120 + 75 * risen) + 10 * Math.sin(risen * 9),
          y: body.height * 0.72 + 150 * risen,
          turn: 14 * Math.sin(risen * 8),
          opacity: Math.min(1, risen * 6, (1 - risen) * 4)
        }
      ]
    })
  )
