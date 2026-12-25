import type { Frame } from "@/features/portraits/constants/frames.constants"
import type { BodyFit } from "@/features/portraits/helpers/body-fit"
import { groundOf, openEdge, viewOf } from "@/features/portraits/helpers/frame-edge"
import { mixPaths } from "@/features/portraits/helpers/mix-paths"

/**
 * The body comes in under the clothes of the bust first, and then those fade away on top of it. Both
 * are cut by one outline that changes its shape, see Portrait.tsx, so no edge is there twice.
 */
const COME = { from: 0.05, to: 0.25 }
const GO = { from: 0.25, to: 0.6 }
/** The line around both. At the ends the drawings have their own, with a collar over it. */
const LINE = { from: 0, to: 0.15 }

const passed = (body: number, { from, to }: typeof COME) =>
  Math.min(1, Math.max(0, (body - from) / (to - from)))

/**
 * The clothes of the bust on their way to the body, and the ones of the body on the same way: both
 * have the same outline at every moment, so one turns into the other.
 */
function fitOnTheWay({ scaleX, scaleY, y }: BodyFit, body: number) {
  const x = 1 + (scaleX - 1) * body
  const down = 1 + (scaleY - 1) * body
  const place = (scale: number, height: number, top: number) =>
    `matrix(${scale} 0 0 ${height} ${200 * (1 - scale)} ${top})`
  return {
    bust: place(x, down, y * body),
    whole: place(x / scaleX, down / scaleY, y * body - (down * y) / scaleY)
  }
}

/**
 * Writes a frame into a drawing, for the steps between two of them. React only draws the first and
 * the last, so a step costs a few attributes and not the whole face. The classes are in Portrait.tsx
 * and in PortraitGhost.tsx.
 */
export function drawFrame(svg: SVGSVGElement, frame: Frame, fit: BodyFit) {
  const clothes = fitOnTheWay(fit, frame.body)
  const write = (selector: string, attributes: Record<string, string | number>) => {
    const element = svg.querySelector(selector)
    for (const [name, value] of Object.entries(attributes)) {
      element?.setAttribute(name, String(value))
    }
  }

  svg.setAttribute("viewBox", viewOf(frame))
  if (frame.open > 0) svg.setAttribute("overflow", "visible")
  else svg.removeAttribute("overflow")
  write(".portrait-edge", { d: openEdge(frame) })
  write(".portrait-ground", groundOf(frame))
  write(".portrait-drop", { transform: `translate(0 ${frame.drop})` })
  for (const path of svg.querySelectorAll<SVGPathElement>(".portrait-morph")) {
    const { bust = "", body = "" } = path.dataset
    path.setAttribute("d", mixPaths(bust, body, frame.body))
  }
  write(".portrait-outline", {
    opacity: Math.min(passed(frame.body, LINE), passed(1 - frame.body, LINE))
  })
  write(".portrait-bust", { transform: clothes.bust, opacity: 1 - passed(frame.body, GO) })
  write(".portrait-whole", { transform: clothes.whole, opacity: passed(frame.body, COME) })
}
