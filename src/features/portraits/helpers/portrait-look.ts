import { isCostume } from "@/features/portraits/constants/costumes.constants"
import { PARTS } from "@/features/portraits/constants/parts.constants"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import type { PartName } from "@/features/portraits/types/portrait.types"

/** Everything a visitor can choose. */
const choices = (Object.keys(PARTS) as PartName[]).map((part) => ({
  part,
  options: PARTS[part].filter((option) => !isCostume(part, option))
}))

/** Every part and its options in words, one part on a line: "face: round, square, oval, heart". */
export const lookList = () =>
  choices.map(({ part, options }) => `${part}: ${options.join(", ")}`).join("\n")

/** What a look is like, for whoever has to write one. */
export const LOOK_EXAMPLE = "face:oval,skin:honey,hair:wavy,hairColor:brown,glasses:round"

const plain = (word: string | undefined) => word?.trim().toLowerCase()

/**
 * The code of a portrait that is written in words, such as "face:oval,skin:honey". An AI can write
 * that and gets a code wrong. What it makes up is left out, and the rest stays as in the default
 * portrait. `undefined` when nothing in it is known.
 */
export function codeOfLook(look: string) {
  const chosen = look.split(",").flatMap((pair) => {
    const [name, word] = pair.split(":").map(plain)
    const choice = choices.find(({ part }) => plain(part) === name)
    const option = choice?.options.find((each) => plain(each) === word)
    return choice && option ? [[choice.part, option]] : []
  })
  if (chosen.length === 0) return undefined
  return encodePortrait({ ...DEFAULT_PORTRAIT, ...Object.fromEntries(chosen) })
}
