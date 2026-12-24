import { HAIRPIN_SPOTS } from "@/features/portraits/constants/hairpin.constants"
import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

const COVERED: Record<Portrait["headwear"], readonly PartName[]> = {
  none: [],
  headscarf: ["face", "hair", "clothes", "earrings", "necklace", "hairpin"],
  beanie: ["hairpin"],
  cap: ["hairpin"],
  bonnet: ["hair", "hairpin"],
  turban: ["hairpin"],
  fez: ["hairpin"],
  hood: ["clothes", "clothesColor", "earrings", "necklace", "hairpin"]
}

/** Whether something else on this portrait covers the part, so that changing it shows nothing. */
export function isHidden(part: PartName, portrait: Portrait) {
  // Earbuds are under the fabric, headphones around the neck go over it.
  if (part === "headphones") {
    const earsCovered = portrait.headwear === "headscarf" || portrait.headwear === "hood"
    return earsCovered && portrait.headphones === "earbuds"
  }
  // Every other style is inside the bonnet. This one is tied below its edge.
  if (part === "hairpin" && HAIRPIN_SPOTS[portrait.hair] === null) return true
  if (part === "hair" && portrait.headwear === "bonnet" && portrait.hair === "lowPonytail") {
    return false
  }
  return COVERED[portrait.headwear].includes(part)
}
