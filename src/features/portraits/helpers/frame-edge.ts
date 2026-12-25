import type { Frame } from "@/features/portraits/constants/frames.constants"

/** Far enough outside for any hair in any jump. */
const OUTSIDE = { left: -300, right: 700, top: -300 }

const mix = (from: number, to: number, progress: number) => from + (to - from) * progress

/** Halfway between two frames the background is halfway too, and so is the opening for the hair. */
export function mixFrames(from: Frame, to: Frame, progress: number) {
  const frame = { ...to }
  for (const key of Object.keys(to) as (keyof Frame)[]) {
    frame[key] = mix(from[key], to[key], progress)
  }
  return frame
}

/**
 * What the background is drawn as. Behind the closed square it is a little larger, so no light edge
 * shows. It has round corners too: where the square ends between two pixels, a browser can leave the
 * last row uncut, and with a full square there would be a line along the whole side.
 */
export function groundOf({ x, y, width, height, radius, open, body }: Frame) {
  return open || body
    ? { x, y, width, height, rx: radius }
    : { x: x - 1, y: y - 1, width: width + 2, height: height + 2, rx: radius + 1 }
}

export const viewOf = ({ viewX, viewY, viewWidth, viewHeight }: Frame) =>
  `${viewX} ${viewY} ${viewWidth} ${viewHeight}`

/** The area where the character shows: only the lower corners cut it once the frame is open. */
export function openEdge({ x, y, width, height, radius, open }: Frame) {
  const right = x + width
  const bottom = y + height
  const sides = bottom - radius
  const corner = `A${radius} ${radius} 0 0 1`
  const outer = {
    left: mix(x, OUTSIDE.left, open),
    right: mix(right, OUTSIDE.right, open),
    top: mix(y, OUTSIDE.top, open)
  }
  return [
    `M${outer.left} ${sides}V${outer.top + radius}${corner} ${outer.left + radius} ${outer.top}`,
    `H${outer.right - radius}${corner} ${outer.right} ${outer.top + radius}`,
    `V${sides}H${right}${corner} ${right - radius} ${bottom}`,
    `H${x + radius}${corner} ${x} ${sides}Z`
  ].join("")
}

/** The lower edge of the background with its corners. */
export function lowerEdge({ x, y, width, height, radius }: Frame) {
  const right = x + width
  const bottom = y + height
  return `M${right} ${bottom - radius}A${radius} ${radius} 0 0 1 ${right - radius} ${bottom}H${x + radius}A${radius} ${radius} 0 0 1 ${x} ${bottom - radius}`
}
