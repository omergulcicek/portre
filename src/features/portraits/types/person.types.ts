import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import type { Locale } from "@/paraglide/runtime.js"

/** A ready-made portrait. The id is what `?p=` holds while it is open. */
export type Person = {
  /** A message where the name is translated. */
  name: string | (() => string)
  id: CharacterId
}

export type Theme = {
  id: string
  title: () => string
  /** The locale whose readers know these people best, see themes-for.ts. */
  home?: Locale
  people: readonly Person[]
}
