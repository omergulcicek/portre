import type { Wardrobe } from "@/features/portraits/types/wardrobe.types"

/** Nothing is here from the start. In the package a server has another file in this place that has it. */
export const PACKED: Wardrobe | undefined = undefined

export const fetchWardrobe = async (): Promise<Wardrobe> =>
  (await import("@/features/portraits/constants/wardrobe.constants")).WARDROBE
