import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

/**
 * Drawn for one of the ready-made portraits. The studio shows a costume only while it is worn, and the
 * shuffle never picks one.
 */
const COSTUMES: { [Part in PartName]?: readonly Portrait[Part][] } = {
  beard: ["balbo", "braided"],
  glasses: ["aviator"],
  clothes: ["tactical", "spySuit", "sorceress", "ranger", "chainmail", "mantle", "cape", "armor"],
  headwear: ["pirate", "horned", "dwarven", "wizard", "starry"]
}

export const isCostume = (part: PartName, option: string) =>
  (COSTUMES[part] as readonly string[] | undefined)?.includes(option) ?? false
