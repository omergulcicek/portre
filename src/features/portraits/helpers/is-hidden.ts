import { HAIRPIN_SPOTS } from "@/features/portraits/constants/hairpin.constants"
import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

const COVERED: Record<Portrait["headwear"], readonly PartName[]> = {
  none: [],
  headscarf: ["face", "hair", "clothes", "earrings", "necklace", "hairpin"],
  beanie: ["hairpin"],
  cap: ["hairpin"],
  flatCap: ["hairpin"],
  bucket: ["hairpin"],
  fedora: ["hairpin"],
  straw: ["hairpin"],
  pirate: ["hairpin"],
  horned: ["hairpin"],
  dwarven: ["hairpin"],
  wizard: ["hairpin"],
  starry: ["hairpin"],
  bonnet: ["hair", "hairpin"],
  turban: ["hairpin"],
  fez: ["hairpin"],
  hood: ["clothes", "clothesColor", "earrings", "necklace", "hairpin"]
}

/** These go through the hair. A crown sits on the head, and can also be taken off again. */
const HELD_BY_HAIR: readonly Portrait["hairpin"][] = ["clip", "bow", "flower"]

/** Whether something else on this portrait covers the part, so that changing it shows nothing. */
export function isHidden(part: PartName, portrait: Portrait) {
  // Earbuds are under the fabric, headphones around the neck go over it.
  if (part === "headphones") {
    const earsCovered = portrait.headwear === "headscarf" || portrait.headwear === "hood"
    return earsCovered && portrait.headphones === "earbuds"
  }
  if (part === "hairpin" && HELD_BY_HAIR.includes(portrait.hairpin)) {
    if (HAIRPIN_SPOTS[portrait.hair] === null) return true
  }
  // Overalls go down to the shoes. A hoodie is worn instead of them.
  if (part === "bottoms" || part === "bottomsColor") {
    return portrait.clothes === "overalls" && portrait.headwear !== "hood"
  }
  // Every other style is inside the bonnet. This one is tied below its edge.
  if (part === "hair" && portrait.headwear === "bonnet" && portrait.hair === "lowPonytail") {
    return false
  }
  return COVERED[portrait.headwear].includes(part)
}
