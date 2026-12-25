import { isHidden } from "@/features/portraits/helpers/is-hidden"
import type {
  PartName,
  Portrait,
  UnavailableReason
} from "@/features/portraits/types/portrait.types"

const JEWELRY = ["earrings", "necklace", "hairpin"] as const

/** Why changing this part would show nothing on this portrait. Undefined when it would. */
export function whyUnavailable(part: PartName, portrait: Portrait): UnavailableReason | undefined {
  const covered = portrait.headwear === "headscarf" ? "headscarf" : "headwear"

  switch (part) {
    case "hair":
      // Always there: picking a hairstyle takes off whatever covers it.
      return undefined
    case "headwearColor":
      return portrait.headwear === "none" ? "noHeadwear" : undefined
    case "accessoryColor":
      if (portrait.headwear === "headscarf") return "headscarf"
      return JEWELRY.some((item) => portrait[item] !== "none" && !isHidden(item, portrait))
        ? undefined
        : "noJewelry"
    case "eyeColor":
      // Dot eyes are all ink.
      return portrait.eyes === "dot" ? "dotEyes" : undefined
    case "hairColor": {
      // Of a goatee under a headscarf, only the outline is left.
      const beardShows =
        portrait.beard !== "none" &&
        !(portrait.beard === "goatee" && portrait.headwear === "headscarf")
      if (beardShows) return undefined
      if (isHidden("hair", portrait)) return covered
      return portrait.hair === "bald" ? "noHair" : undefined
    }
    case "hairpin":
      // A hat over the hair is the first thing to take off.
      if (portrait.headwear === "none" && isHidden(part, portrait)) return "shortHair"
      return isHidden(part, portrait) ? covered : undefined
    case "bottoms":
    case "bottomsColor":
      return isHidden(part, portrait) ? "overalls" : undefined
    default:
      return isHidden(part, portrait) ? covered : undefined
  }
}
