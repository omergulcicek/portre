import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The colors that are next to each other in a portrait. The same name is the same color everywhere. */
export type Shade = Portrait["clothesColor" | "headwearColor" | "hairColor"]

/** What does not go with a color on the same person. Only the shuffle reads these lists. */
export const CLASHES: Partial<Record<Shade, readonly Shade[]>> = {
  red: ["pink", "green", "turquoise", "lilac"],
  pink: ["red", "green", "yellow"],
  green: ["red", "pink", "turquoise", "lilac"],
  turquoise: ["red", "green", "navy"],
  yellow: ["pink", "lilac"],
  lilac: ["red", "green", "yellow"],
  navy: ["turquoise", "black"],
  black: ["navy"]
}

/** What disappears in a background or fights with it. The strong ones have the long lists. */
export const LOST_ON: Record<Portrait["background"], readonly Shade[]> = {
  cream: ["cream"],
  yellow: ["yellow", "blonde"],
  pink: ["pink"],
  lilac: ["lilac"],
  sky: ["turquoise"],
  green: ["green", "turquoise"],
  turquoise: ["turquoise", "green"],
  blue: ["navy", "turquoise", "green", "lilac"],
  coral: ["red", "pink", "copper", "green", "lilac"]
}

/** Hair that is not dyed. A beard only grows in these. */
export const NATURAL_HAIR: readonly Portrait["hairColor"][] = [
  "black",
  "brown",
  "copper",
  "lightBrown",
  "blonde",
  "silver"
]

/** A suit is not made in every color. */
export const SUIT_COLORS: readonly Portrait["clothesColor"][] = ["black", "navy", "white"]
