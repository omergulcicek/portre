import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import { CODE_ORDER } from "@/features/portraits/constants/code-order.constants"
import { isCostume, withoutCostume } from "@/features/portraits/constants/costumes.constants"
import { LOOKS } from "@/features/portraits/constants/looks.constants"
import { BODY_PARTS, PARTS } from "@/features/portraits/constants/parts.constants"
import { harmonize } from "@/features/portraits/helpers/harmonize"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

/** Marks the code format, and keeps an all-digit code from being read as a number in the URL. */
const FORMAT = "a"

/** The parts of the first shared links. It never grows, or a new part would turn old links into ghosts. */
const FIRST_PARTS = 19

const PATTERN = new RegExp(`^${FORMAT}[0-9a-z]{${FIRST_PARTS},}$`)

const PART_NAMES = Object.keys(CODE_ORDER) as PartName[]

export const DEFAULT_PORTRAIT: Portrait = {
  face: "round",
  skin: "peach",
  hair: "short",
  hairColor: "brown",
  eyes: "round",
  eyeColor: "brown",
  nose: "button",
  beard: "none",
  glasses: "none",
  clothes: "sweater",
  clothesColor: "white",
  background: "turquoise",
  headwearColor: "navy",
  earrings: "none",
  necklace: "none",
  hairpin: "none",
  accessoryColor: "gold",
  headwear: "none",
  headphones: "none",
  mouth: "smile",
  height: "medium",
  build: "average",
  bottoms: "trousers",
  bottomsColor: "denim",
  shoes: "sneakers",
  shoesColor: "white"
}

function buildPortrait(pick: (part: PartName, position: number) => string | undefined) {
  const entries = PART_NAMES.map((part, position) => [
    part,
    pick(part, position) ?? DEFAULT_PORTRAIT[part]
  ])
  return Object.fromEntries(entries) as Portrait
}

/**
 * One code per portrait: the newer parts are only written up to the last one that is not the default,
 * so a face without them keeps the short code it was first shared with.
 */
export function encodePortrait(portrait: Portrait) {
  const lastNew = PART_NAMES.map((part) => portrait[part] !== DEFAULT_PORTRAIT[part]).lastIndexOf(
    true
  )
  const written = PART_NAMES.slice(0, Math.max(FIRST_PARTS, lastNew + 1))
  const indexes = written.map((part) => CODE_ORDER[part].indexOf(portrait[part]).toString(36))
  return FORMAT + indexes.join("")
}

const isCharacter = (id: string, characters: object): id is CharacterId =>
  Object.hasOwn(characters, id)

function readCode(code: string): Portrait | null {
  if (!PATTERN.test(code)) return null

  const indexes = code.slice(FORMAT.length)
  const optionAt = (part: PartName, position: number) =>
    CODE_ORDER[part][parseInt(indexes[position] ?? "", 36)]
  const known = PART_NAMES.every(
    (part, position) => position >= indexes.length || optionAt(part, position) !== undefined
  )
  return known ? buildPortrait(optionAt) : null
}

/**
 * The default portrait without a code, and `null` for a code that nobody has. The name of a ready-made
 * portrait works like a code, once its file is loaded, see needs-wardrobe.ts. A code from before the
 * newest parts gets their defaults, and the parts of a newer one that are not known here are left out.
 * A costume belongs to a name, so a code gets plain clothes instead.
 */
export function decodePortrait(code: string | undefined): Portrait | null {
  if (!code) return DEFAULT_PORTRAIT
  const characters = getWardrobe()?.characters
  if (characters && isCharacter(code, characters)) {
    const portrait = readCode(characters[code])
    return portrait && { ...portrait, character: code }
  }
  const portrait = readCode(code)
  return portrait && withoutCostume(portrait)
}

export function randomPortrait(random: () => number = Math.random) {
  const look = random() < 0.5 ? LOOKS[0] : LOOKS[1]

  const portrait = buildPortrait((part) => {
    if ((BODY_PARTS as readonly PartName[]).includes(part)) return undefined
    const options = look[part] ?? PARTS[part].filter((option) => !isCostume(part, option))
    // Half the time an optional part stays off, so faces do not come out wearing everything.
    if (options[0] === "none" && random() < 0.5) return "none"
    return options[Math.floor(random() * options.length)]
  })
  const uncovered = portrait.headwear === "headscarf" && portrait.clothes === "sleeveless"
  return harmonize(uncovered ? { ...portrait, clothes: "tee" } : portrait, random)
}
