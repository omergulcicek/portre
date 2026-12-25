import { PEOPLE } from "@/features/portraits/constants/people.constants"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"

/** One of the ready-made people. */
export function personPortrait(name: (typeof PEOPLE)[number]["name"]) {
  return decodePortrait(PEOPLE.find((person) => person.name === name)?.code) ?? DEFAULT_PORTRAIT
}
