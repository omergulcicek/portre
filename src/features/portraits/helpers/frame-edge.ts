import type { Frame } from "@/features/portraits/constants/frames.constants"

/** Far enough outside for any hair in any jump. */
const OUTSIDE = { left: -100, right: 500, top: -100 }

const mix = (from: number, to: number, progress: number) => from + (to - from) * progress

/** Halfway between two frames the background is halfway too, and so is the opening for the hair. */
export function mixFrames(from: Frame, to: Frame, progress: number): Frame {
  const at = (key: keyof Frame) => mix(from[key], to[key], progress)
  return {
    viewX: at("viewX"),
    viewY: at("viewY"),
    viewWidth: at("viewWidth"),
    viewHeight: at("viewHeight"),
    x: at("x"),
    y: at("y"),
    width: at("width"),
    height: at("height"),
    radius: at("radius"),
    open: at("open")
  }
}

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
