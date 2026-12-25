import { WARDROBE } from "@/features/portraits/constants/wardrobe.constants"

/** Takes the place of wardrobe-source.ts on a server, which draws a portrait at once. */
export const PACKED = WARDROBE

export const fetchWardrobe = () => Promise.resolve(WARDROBE)
