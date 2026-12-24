import { HOP_DURATION, hopFrames } from "@/features/portraits/helpers/hop"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"

/** Only the character in `frame` jumps; the frame and the page around it stay still. */
export function playHop(frame: HTMLElement | null, side: number) {
  if (prefersStill()) return
  for (const [part, keyframes] of Object.entries(hopFrames(side))) {
    for (const element of frame?.querySelectorAll(`.${part}`) ?? []) {
      // Added to the movement there is, so a jump never cuts off another one.
      element.animate(keyframes, { duration: HOP_DURATION, composite: "add" })
    }
  }
}
