import { BRAND_ID } from "@/features/portraits/constants/brand.constants"
import { isCostume } from "@/features/portraits/constants/costumes.constants"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { isWardrobeSettled } from "@/features/portraits/helpers/wardrobe"

const NAME = /^[a-z]+(-[a-z]+)*$/

/** Whether the file of the ready-made portraits is still missing for this id: a name or a costume. */
export function needsWardrobe(id: string | undefined) {
  if (!id || id === BRAND_ID || isWardrobeSettled()) return false
  const portrait = decodePortrait(id)
  if (!portrait) return NAME.test(id)
  return isCostume("clothes", portrait.clothes) || isCostume("headwear", portrait.headwear)
}
