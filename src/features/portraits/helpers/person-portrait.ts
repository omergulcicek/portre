import { COMMENTERS } from "@/features/portraits/constants/commenters.constants"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"

/** One of the people in the examples. */
export function personPortrait(name: keyof typeof COMMENTERS) {
  return decodePortrait(COMMENTERS[name]) ?? DEFAULT_PORTRAIT
}
