import { CubistFace } from "@/features/portraits/components/CubistFace"
import { CubistRoom } from "@/features/portraits/components/CubistRoom"
import { during } from "@/features/portraits/helpers/track"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

const ROOM = "cubist-room"
/** The planes of the head, then what is on it, and the cap at last. */
const PLANES = [
  "plane-1",
  "plane-2",
  "plane-3",
  "plane-4",
  "plane-5",
  "plane-6",
  "plane-7",
  "plane-8",
  "plane-9"
] as const
const START = 500
const STEP = 150
const END = 5400

/** Turns into one of his own portraits, plane by plane, and back. */
export const cubism = {
  duration: 6400,
  frame: (time) => ({
    props: {
      [ROOM]: { x: 0, y: 0, opacity: during(time, 250, END + 750, 500) },
      ...Object.fromEntries(
        PLANES.map((name, index) => {
          // The last one to come is the first to go, so the real face never shows between two planes.
          const there = during(
            time,
            START + index * STEP,
            END + (PLANES.length - index) * 60 + 260,
            260
          )
          const size = 0.7 + 0.3 * there
          return [
            name,
            {
              x: 0,
              y: 0,
              turn: (1 - there) * (index % 2 ? 16 : -16),
              width: size,
              stretch: size,
              opacity: Math.min(1, there * 2)
            } satisfies PropPose
          ]
        })
      )
    }
  }),
  beats: () => [{ at: 0, expression: "calm", look: "ahead" }],
  behind: ({ height }) => <CubistRoom name={ROOM} height={height} />,
  front: ({ height }) => <CubistFace names={PLANES} height={height} />
} satisfies Trick
