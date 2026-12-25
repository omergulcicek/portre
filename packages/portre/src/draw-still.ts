import { createElement } from "react"

import { renderToStaticMarkup } from "react-dom/server"

import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { BRAND_ID } from "@/features/portraits/constants/brand.constants"
import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { portraitTitle } from "@/features/portraits/helpers/portrait-title"
import type { PortreProps } from "@/features/portraits/types/portre.types"

/** One drawing as text, `bare` without its background. The prefix keeps its ids apart from every other drawing on the page. */
export function drawStill(
  { id, title, popOut, fullBody, bare }: PortreProps & { bare?: boolean },
  prefix: string
) {
  const portrait = decodePortrait(id)
  const svg = renderToStaticMarkup(
    createElement(PortraitOrGhost, {
      portrait,
      brand: id === BRAND_ID,
      frame: (popOut ?? DEFAULT_OPTIONS.popOut) ? "popOut" : "closed",
      fullBody,
      bare,
      hem: true,
      title: portraitTitle(portrait, title)
    })
  )
  const safe = prefix.replace(/[^\w-]/g, "")
  return svg.replace(/ id="/g, `$&${safe}`).replace(/url\(#/g, `$&${safe}`)
}
