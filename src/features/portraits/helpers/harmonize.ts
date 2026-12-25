import {
  CLASHES,
  LOST_ON,
  NATURAL_HAIR,
  SUIT_COLORS
} from "@/features/portraits/constants/harmony.constants"
import type { Shade } from "@/features/portraits/constants/harmony.constants"
import { ownColor } from "@/features/portraits/constants/palette.constants"
import { PARTS } from "@/features/portraits/constants/parts.constants"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import type { Portrait } from "@/features/portraits/types/portrait.types"

const clash = (one: Shade, other: Shade) => CLASHES[one]?.includes(other) ?? false

/** The large colors that show, from top to bottom. */
export function shadesOf(portrait: Portrait): Shade[] {
  return [
    ...(portrait.headwear === "none" ? [] : [portrait.headwearColor]),
    ...(portrait.hair === "bald" || isHidden("hair", portrait) ? [] : [portrait.hairColor]),
    ...(isHidden("clothesColor", portrait) ? [] : [portrait.clothesColor])
  ]
}

/** Keeps the parts of a shuffled portrait, and picks colors for them that go together. */
export function harmonize(portrait: Portrait, random: () => number): Portrait {
  const pick = <T>(options: readonly T[], fits: (option: T) => boolean) => {
    const good = options.filter(fits)
    const from = good.length > 0 ? good : options
    return from[Math.floor(random() * from.length)] as T
  }

  // A fez is red and a turban is white, so the rest follows them.
  const dressed = { ...portrait, ...ownColor("headwear", portrait.headwear) }
  const dyed = !NATURAL_HAIR.includes(dressed.hairColor)
  const fixed = ownColor("headwear", dressed.headwear) !== undefined
  if (
    dyed &&
    (dressed.beard !== "none" || (fixed && clash(dressed.hairColor, dressed.headwearColor)))
  ) {
    dressed.hairColor = pick(NATURAL_HAIR, () => true)
  }
  const hair = dressed.hair === "bald" || isHidden("hair", dressed) ? [] : [dressed.hairColor]
  if (dressed.headwear !== "none" && !fixed) {
    dressed.headwearColor = pick(PARTS.headwearColor, (color) =>
      hair.every((shade) => !clash(color, shade))
    )
  }
  const above = dressed.headwear === "none" ? hair : [...hair, dressed.headwearColor]
  dressed.clothesColor = pick(
    dressed.clothes === "suit" ? SUIT_COLORS : PARTS.clothesColor,
    (color) => above.every((shade) => !clash(color, shade))
  )
  const shades = shadesOf(dressed)
  dressed.background = pick(PARTS.background, (background) =>
    shades.every((shade) => !LOST_ON[background].includes(shade))
  )
  return dressed
}
