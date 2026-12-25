import { FRAMES, FULL_BODY_FRAMES } from "@/features/portraits/constants/frames.constants"
import type { Frame } from "@/features/portraits/constants/frames.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The frame of a bust, or the one of a full body of this height, also in the square of a bust. */
export function pickFrame(
  name: keyof typeof FRAMES,
  fullBody: boolean | "square" | "halfSquare",
  height: Portrait["height"]
): Frame {
  if (!fullBody) return FRAMES[name]
  const frames = FULL_BODY_FRAMES[height]
  if (fullBody === "square") {
    if (name === "closed") return frames.closedSquare
    if (name === "popOut") return frames.popOutSquare
  }
  if (fullBody === "halfSquare") {
    if (name === "closed") return frames.closedHalf
    if (name === "popOut") return frames.popOutHalf
  }
  return frames[name]
}
