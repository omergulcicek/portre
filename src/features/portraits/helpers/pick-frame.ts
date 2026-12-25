import { FRAMES, FULL_BODY_FRAMES } from "@/features/portraits/constants/frames.constants"
import type { Frame } from "@/features/portraits/constants/frames.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The frame of a bust, or the one of a full body of this height. */
export function pickFrame(
  name: keyof typeof FRAMES,
  fullBody: boolean,
  height: Portrait["height"]
): Frame {
  return fullBody ? FULL_BODY_FRAMES[height][name] : FRAMES[name]
}
