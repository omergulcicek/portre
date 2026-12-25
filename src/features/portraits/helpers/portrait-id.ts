import { encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** What to share: the name of a ready-made portrait, and the code of any other. */
export const portraitId = (portrait: Portrait) => portrait.character ?? encodePortrait(portrait)

/** After a change. Whoever puts a ready-made portrait back together gets its name again. */
export function changedId(portrait: Portrait) {
  const code = encodePortrait(portrait)
  const names = Object.entries(getWardrobe()?.characters ?? {})
  return names.find(([, each]) => each === code)?.[0] ?? code
}
