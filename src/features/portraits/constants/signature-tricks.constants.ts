import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import type { SignatureTrick } from "@/features/portraits/types/trick.types"

/** These characters have a trick of their own, and never do the ones of the others. */
export const SIGNATURE_TRICKS: Partial<Record<CharacterId, SignatureTrick>> = {
  einstein: "tongueOut",
  "freddie-mercury": "encore",
  "steve-jobs": "lensGlow",
  "michael-jackson": "smoothLean",
  tesla: "highVoltage",
  "baris-manco": "ringSign",
  "zeki-muren": "goodEvening",
  "turkan-soray": "longLashes",
  gandalf: "whiteLight",
  frodo: "vanish",
  legolas: "archery",
  aragorn: "swordplay",
  gimli: "warCry",
  galadriel: "radiance",
  "harry-potter": "snitch",
  hermione: "feather",
  ron: "backfire",
  dumbledore: "fireworks",
  snape: "potion",
  hagrid: "cake",
  thor: "thunder",
  "jack-sparrow": "swagger",
  "black-widow": "crossfire",
  "scarlet-witch": "chaosMagic",
  "tony-stark": "flight",
  "doctor-strange": "mandalas",
  loki: "illusion"
}

/** These happen in the face, so the character stays as close as it is. */
export const CLOSE_UPS: readonly SignatureTrick[] = [
  "tongueOut",
  "ringSign",
  "goodEvening",
  "longLashes",
  "lensGlow"
]

/** The camera only goes back to the hem of the clothes. */
export const HALF_BODIES: readonly SignatureTrick[] = ["swordplay"]
