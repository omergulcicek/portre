import {
  BODY_SCALE,
  GROUND,
  SHOULDERS,
  STREET_SCALE
} from "@/features/portraits/constants/body.constants"
import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { WARDROBE } from "@/features/portraits/constants/wardrobe.constants"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { portreWidth } from "@/features/portraits/helpers/portre-width"
import { provideWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { PortreIdProps } from "@/features/portraits/types/portre.types"

import { drawStill } from "./draw-still"

type Options = {
  prefix?: string
}

type SvgOptions = Options & Pick<PortreIdProps, "size" | "fullBody" | "popOut" | "title">

/** Nobody sees it, but whoever opens the file finds out where it is from. */
const CREDIT = "<!-- Made with portre.io -->"

// The functions answer at once, so here the ready-made portraits can not come later.
provideWardrobe(WARDROBE)

/** Whether somebody has this code. No code at all is nobody, and the brand is not a person. */
export const isPortreCode = (code: unknown): code is string =>
  typeof code === "string" && code !== "" && decodePortrait(code) !== null

/** No code at all is the default portrait elsewhere, but here it is nobody, and nobody is a ghost. */
const idOf = (code: string) => code || "nobody"

/** Two drawings with the same prefix are the same drawing, so their ids may be the same as well. */
const prefixFor = (code: string, kind: string) => `portre-${kind}-${code}-`

export function portreSvg(code: string, options: SvgOptions = {}) {
  const { fullBody = false, popOut = false, title } = options
  // It is written into markup, and without types it can be any text, such as one from an address.
  const asked = Number(options.size ?? DEFAULT_OPTIONS.size)
  const size = asked > 0 && Number.isFinite(asked) ? asked : DEFAULT_OPTIONS.size
  const kind = fullBody ? "body" : popOut ? "out" : "bust"
  const { prefix = prefixFor(code, kind) } = options
  return drawStill({ id: idOf(code), title, popOut, fullBody }, prefix).replace(
    /<svg([^>]*)>/,
    (_, attributes: string) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${portreWidth(size, fullBody)}" height="${size}"${attributes}>${CREDIT}`
  )
}

export function portreGroup(code: string, { prefix }: Options = {}) {
  const svg = drawStill(
    { id: idOf(code), fullBody: true, bare: true },
    prefix ?? prefixFor(code, "group")
  )
  const content = svg.slice(svg.indexOf(">") + 1, svg.lastIndexOf("</svg>"))
  return `<g transform="scale(${STREET_SCALE.toFixed(6)}) translate(-200 ${-GROUND})">${content}</g>`
}

export function portreShoulders(code: string) {
  const { height } = decodePortrait(code) ?? DEFAULT_PORTRAIT
  return SHOULDERS[height] * BODY_SCALE * STREET_SCALE
}
