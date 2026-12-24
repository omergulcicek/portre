import { SHARE_IMAGE } from "@/features/portraits/constants/share-image.constants"
import { decodePortrait, encodePortrait } from "@/features/portraits/helpers/portrait-code"

/** The image of a portrait, or nothing without a code or with one that nobody has. */
export function shareImagePath(code: string | undefined) {
  const portrait = code ? decodePortrait(code) : null
  // Written again, so every spelling of one portrait shares one image.
  return portrait && `/og/${encodePortrait(portrait)}.png?v=${SHARE_IMAGE.version}`
}
