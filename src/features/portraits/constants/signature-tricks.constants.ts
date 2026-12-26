import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import type { SignatureTrick } from "@/features/portraits/types/trick.types"

/** These characters have a trick of their own, and never do the ones of the others. */
export const SIGNATURE_TRICKS: Partial<Record<CharacterId, SignatureTrick>> = {
  einstein: "tongueOut",
  "freddie-mercury": "encore",
  "turkan-soray": "longLashes",
  "bulent-ersoy": "aria",
  "steve-jobs": "lensGlow",
  "fatih-sultan-mehmet": "roseScent",
  "mona-lisa": "painting",
  "van-gogh": "brushwork",
  picasso: "cubism",
  "michael-jackson": "smoothLean",
  tesla: "highVoltage",
  "baris-manco": "ringSign",
  gandalf: "whiteLight",
  legolas: "archery",
  aragorn: "swordplay",
  gimli: "warCry",
  galadriel: "radiance",
  "harry-potter": "snitch",
  hermione: "feather",
  ron: "backfire",
  dumbledore: "fireworks",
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
  "longLashes",
  "lensGlow",
  "brushwork",
  "cubism"
]

/** The camera only goes back to the hem of the clothes. */
export const HALF_BODIES: readonly SignatureTrick[] = ["swordplay", "painting"]
