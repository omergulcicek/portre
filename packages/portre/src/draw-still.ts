import { createElement } from "react"

import { renderToStaticMarkup } from "react-dom/server"

import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { BRAND_ID } from "@/features/portraits/constants/brand.constants"
import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { portraitTitle } from "@/features/portraits/helpers/portrait-title"
import type { PortreIdProps } from "@/features/portraits/types/portre.types"

/** One drawing as text, `bare` without its background. The prefix keeps its ids apart from every other drawing on the page. */
export function drawStill(
  { id, title, popOut, fullBody, bare }: PortreIdProps & { bare?: boolean },
  prefix: string
) {
  const svg = renderToStaticMarkup(
    createElement(PortraitOrGhost, {
      portrait: decodePortrait(id),
      brand: id === BRAND_ID,
      frame: (popOut ?? DEFAULT_OPTIONS.popOut) ? "popOut" : "closed",
      fullBody,
      bare,
      hem: true,
      title: portraitTitle(id, title)
    })
  )
  const safe = prefix.replace(/[^\w-]/g, "")
  return svg.replace(/ id="/g, `$&${safe}`).replace(/url\(#/g, `$&${safe}`)
}
