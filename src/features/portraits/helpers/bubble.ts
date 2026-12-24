/** A bubble pops on its own after this many milliseconds. */
export const BUBBLE_TIME = 2700
/** Smaller than this it goes back into the mouth: there is too little gum for a pop. */
export const SMALLEST_POP = 0.15

const SMALLEST = 6
const LARGEST = 48

/** Where the bubble touches the lips, on the 400 grid. It grows down from there, away from the eyes. */
export const BUBBLE_TOP = 248

/**
 * How big the bubble is after a while, from 0 to 1: fast at first, then slower and slower. It is the
 * same curve as `portrait-bubble` in tailwind.css, so it can pop at the size it has on the screen.
 */
export function bubbleSize(time: number) {
  const progress = Math.min(1, Math.max(0, time / BUBBLE_TIME))
  return 1 - (1 - progress) ** 2
}

/** The radius on the 400 grid, up to the middle of the outline. */
export const bubbleRadius = (size: number) => SMALLEST + (LARGEST - SMALLEST) * size
