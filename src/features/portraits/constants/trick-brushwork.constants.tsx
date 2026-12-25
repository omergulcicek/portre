import { PaintedNight } from "@/features/portraits/components/PaintedNight"
import { during } from "@/features/portraits/helpers/track"
import type { PropPose, Trick } from "@/features/portraits/types/trick.types"

/** From the edge to the head. */
const PARTS = ["night-1", "night-2", "night-3", "night-4", "night-5", "night-6"] as const
const START = 250
const STEP = 210
const END = 5900

/** The night of his self-portrait is painted around him, and he sits still for it. */
export const brushwork = {
  duration: 6500,
  frame: (time) => ({
    props: Object.fromEntries(
      PARTS.map((name, index) => {
        // It goes the way it came.
        const opacity = during(time, START + index * STEP, END - index * 90 + 450, 450)
        return [name, { x: 0, y: 0, opacity } satisfies PropPose]
      })
    )
  }),
  beats: () => [{ at: 0, expression: "calm", look: "ahead" }],
  behind: ({ height }) => <PaintedNight names={PARTS} height={height} />
} satisfies Trick
