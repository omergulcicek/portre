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
  /** The one locale that shows it, for people whom few know elsewhere. */
  only?: Locale
  people: readonly Person[]
}
