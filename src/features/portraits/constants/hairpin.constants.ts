import type { Portrait } from "@/features/portraits/types/portrait.types"

/** Where a hairpin holds the hair, and the direction the hair is combed there, in degrees. */
type HairpinSpot = readonly [x: number, y: number, angle: number]

/** Every hairstyle picks a spot, or none when it is too short to hold anything. */
export const HAIRPIN_SPOTS: Record<Portrait["hair"], HairpinSpot | null> = {
  bald: null,
  buzz: null,
  short: [256, 114, 38],
  spiky: [256, 114, 44],
  afro: [258, 106, 42],
  bob: [254, 114, 36],
  bun: [250, 104, 40],
  ponytail: [250, 102, 40],
  lowPonytail: [257, 113, 48],
  curly: [257, 113, 48],
  braids: [256, 104, 42],
  long: [252, 107, 42],
  wavy: [254, 106, 36],
  extraLong: [251, 107, 44],
  sideSwept: [252, 108, 40],
  sideBraid: [254, 106, 42]
}

/** Where a crown sits: a little back from the hairline, or on the skull without hair, and how far it leans, in degrees. */
export const CROWN_SPOTS: Record<Portrait["hair"], HairpinSpot> = {
  bald: [200, 96, 0],
  buzz: [200, 94, 0],
  short: [200, 75, 0],
  spiky: [200, 86, 0],
  afro: [200, 84, 0],
  bob: [200, 77, 0],
  bun: [200, 88, 0],
  // Moves away from the hair tie.
  ponytail: [212, 82, 5],
  lowPonytail: [200, 92, 0],
  curly: [200, 92, 0],
  braids: [200, 86, 0],
  long: [200, 77, 0],
  wavy: [200, 76, 0],
  extraLong: [200, 76, 0],
  sideSwept: [200, 91, 0],
  sideBraid: [200, 78, 0]
}
