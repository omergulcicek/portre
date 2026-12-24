import type { HatFit, Portrait } from "@/features/portraits/types/portrait.types"

/** The volume a hat closes over. Every hairstyle picks one, and a new one does not compile without. */
export const HAT_FITS: Record<Portrait["hair"], HatFit> = {
  short: "regular",
  buzz: "skull",
  spiky: "regular",
  curly: "full",
  long: "regular",
  bun: "regular",
  bob: "regular",
  bald: "skull",
  braids: "full",
  afro: "full",
  ponytail: "regular",
  wavy: "full",
  lowPonytail: "regular",
  extraLong: "regular",
  sideSwept: "full"
}

/** The line on the head where hats end. They grow and shrink away from it, never over the brows. */
export const HAT_LINE = 150

/** How a hat drawn for the widest head is scaled: sideways from the middle, and up from the line. */
export const HAT_SCALES: Record<HatFit, { width: number; height: number }> = {
  skull: { width: 0.81, height: 0.78 },
  regular: { width: 0.9, height: 0.9 },
  full: { width: 0.97, height: 0.96 }
}
