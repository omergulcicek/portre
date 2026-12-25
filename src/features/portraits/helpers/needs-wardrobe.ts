import { BRAND_ID } from "@/features/portraits/constants/brand.constants"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { isWardrobeSettled } from "@/features/portraits/helpers/wardrobe"

const NAME = /^[a-z]+(-[a-z]+)*$/

/** Whether the file of the ready-made portraits is still missing for this id, which is a name then. */
export function needsWardrobe(id: string | undefined) {
  if (!id || id === BRAND_ID || isWardrobeSettled()) return false
  return decodePortrait(id) === null && NAME.test(id)
}
