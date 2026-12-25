import { BRAND_ID, BRAND_TITLE } from "@/features/portraits/constants/brand.constants"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"

/** The given title, or the name of the brand or a ready-made portrait. An empty title makes it decorative. */
export function portraitTitle(id: string, title: string | undefined) {
  if (title !== undefined) return title || undefined
  if (id === BRAND_ID) return BRAND_TITLE
  const character = decodePortrait(id)?.character
  return character && getWardrobe()?.names[character]
}
