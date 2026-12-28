import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { needsWardrobe } from "@/features/portraits/helpers/needs-wardrobe"
import { portreSize } from "@/features/portraits/helpers/portre-size"
import { portreWidth } from "@/features/portraits/helpers/portre-width"
import type { PortreIdProps } from "@/features/portraits/types/portre.types"

import { drawStill } from "./draw-still"

/**
 * The portrait as it stands before the script of the page runs, and without one. It is a child of the
 * tag, so the live drawing in the shadow root takes its place. `key` has to be different for every
 * avatar on the page: unlike the live ones, these share their ids.
 */
export function stillHtml(props: PortreIdProps, key: string) {
  // The tag shows it as soon as its file is here. A server always has it.
  if (needsWardrobe(props.id)) return ""
  const size = portreSize(props.size)
  const fullBody = props.fullBody ?? DEFAULT_OPTIONS.fullBody
  // Two apps on one page can give out the same key, but then the portrait is still in the id.
  return drawStill(props, `p${key}${props.id}`).replace(
    "<svg",
    `<svg width="${portreWidth(size, fullBody)}" height="${size}" style="display:block"`
  )
}

/** The tag has its size before the script runs, so nothing on the page moves when it does. */
export function boxStyle(asked?: number, fullBody: boolean = DEFAULT_OPTIONS.fullBody) {
  // What is no size is the usual one for the live drawing, so the box has to be that large too.
  const size = portreSize(asked)
  return {
    display: "inline-block",
    verticalAlign: "top",
    width: `${portreWidth(size, fullBody)}px`,
    height: `${size}px`
  } as const
}
