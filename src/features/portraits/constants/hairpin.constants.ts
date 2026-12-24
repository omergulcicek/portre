import type { Portrait } from "@/features/portraits/types/portrait.types"

/** Where a hairpin holds the hair, and the direction the hair is combed there, in degrees. */
type HairpinSpot = readonly [x: number, y: number, angle: number]

/** Every hairstyle picks a spot, or none when it is too short to hold anything. */
export const HAIRPIN_SPOTS: Record<Portrait["hair"], HairpinSpot | null> = {
  bald: null,
  buzz: null,
  short: [256, 114, 38],
  spiky: [256, 114, 44],
  curly: [254, 106, 38],
  afro: [258, 106, 42],
  bob: [254, 114, 36],
  bun: [250, 104, 40],
  ponytail: [250, 102, 40],
  lowPonytail: [257, 113, 48],
  braids: [256, 104, 42],
  long: [252, 107, 42],
  wavy: [254, 106, 36],
  extraLong: [251, 107, 44],
  sideSwept: [252, 108, 40]
}
