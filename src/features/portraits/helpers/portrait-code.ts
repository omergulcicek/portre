import { LOOKS } from "@/features/portraits/constants/looks.constants"
import { PARTS } from "@/features/portraits/constants/parts.constants"
import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

/** Marks the code format, and keeps an all-digit code from being read as a number in the URL. */
const FORMAT = "b"

const PART_NAMES = Object.keys(PARTS) as PartName[]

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
  headwearColor: "pink",
  earrings: "none",
  necklace: "none",
  hairpin: "none",
  accessoryColor: "gold",
  headwear: "none",
  headphones: "none"
}

function buildPortrait(pick: (part: PartName, position: number) => string | undefined) {
  const entries = PART_NAMES.map((part, position) => [
    part,
    pick(part, position) ?? DEFAULT_PORTRAIT[part]
  ])
  return Object.fromEntries(entries) as Portrait
}

export function encodePortrait(portrait: Portrait) {
  const indexes = PART_NAMES.map((part) =>
    (PARTS[part] as readonly string[]).indexOf(portrait[part]).toString(36)
  )
  return FORMAT + indexes.join("")
}

/** Unknown or missing characters fall back to the default part, so an old or broken link opens. */
export function decodePortrait(code: string | undefined) {
  if (!code?.startsWith(FORMAT)) return DEFAULT_PORTRAIT

  return buildPortrait((part, position) => PARTS[part][parseInt(code[position + 1] ?? "", 36)])
}

export function randomPortrait(random: () => number = Math.random) {
  const look = random() < 0.5 ? LOOKS[0] : LOOKS[1]

  const portrait = buildPortrait((part) => {
    const options = look[part] ?? PARTS[part]
    // Half the time an optional part stays off, so faces do not come out wearing everything.
    if (options[0] === "none" && random() < 0.5) return "none"
    return options[Math.floor(random() * options.length)]
  })
  const uncovered = portrait.headwear === "headscarf" && portrait.clothes === "sleeveless"
  return uncovered ? { ...portrait, clothes: "tee" as const } : portrait
}
