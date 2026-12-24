/** Turns something drawn on the left half of the 400 grid into its right twin. */
export const MIRROR = "matrix(-1 0 0 1 400 0)"

/** The transforms that draw one shape on both sides. */
export const SIDES = ["", MIRROR] as const

/** The shoulders and the chest, up to a round neckline. */
export const TORSO =
  "M62 420C62 356 98 330 164 316C172 344 228 344 236 316C302 330 338 356 338 420Z"
