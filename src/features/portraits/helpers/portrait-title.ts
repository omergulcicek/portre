import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The given title, or the full name of a ready-made portrait. An empty title makes it decorative. */
export function portraitTitle(portrait: Portrait | null, title: string | undefined) {
  const name = portrait?.character && getWardrobe()?.names[portrait.character]
  return (title ?? name) || undefined
}
