import {
  DEFAULT_PORTRAIT,
  encodePortrait,
  randomPortrait
} from "@/features/portraits/helpers/portrait-code"
import { seededNumbers } from "@/features/portraits/helpers/seeded-numbers"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** The first that everybody tries are picked by hand. */
const FIRST: Partial<Record<string, Portrait>> = {
  // Blond with blue eyes.
  "1": {
    ...DEFAULT_PORTRAIT,
    ...{ face: "oval", skin: "peach", hair: "short", hairColor: "blonde", eyeColor: "blue" },
    ...{ beard: "stubble", mouth: "grin", clothes: "jacket", clothesColor: "navy" },
    background: "yellow"
  },
  // Long hair, thrown to one side.
  "2": {
    ...DEFAULT_PORTRAIT,
    ...{ face: "heart", skin: "porcelain", hair: "sideSwept", hairColor: "brown", eyes: "lashes" },
    ...{ eyeColor: "green", clothes: "sweater", clothesColor: "red", earrings: "hoop" },
    background: "turquoise"
  },
  // Dark curls and a mustache.
  "3": {
    ...DEFAULT_PORTRAIT,
    ...{ face: "square", skin: "honey", hair: "spiky", hairColor: "black", beard: "mustache" },
    ...{
      nose: "long",
      glasses: "round",
      mouth: "smirk",
      clothes: "striped",
      clothesColor: "white"
    },
    background: "coral"
  }
}

/** Longer ones are not exact as a number. */
const NUMBER = /^(0|[1-9]\d{0,14})$/

/** Tones that look alike next to each other. */
const TONES: Record<Portrait["skin"], "light" | "medium" | "dark"> = {
  porcelain: "light",
  peach: "light",
  honey: "medium",
  caramel: "dark",
  cocoa: "dark",
  espresso: "dark"
}

/** FNV-1a, and then mixed once more, so texts that are nearly the same share nothing. */
function hash(text: string) {
  let state = 2166136261
  for (let index = 0; index < text.length; index++) {
    state = Math.imul(state ^ text.charCodeAt(index), 16777619)
  }
  state = Math.imul(state ^ (state >>> 16), 2246822507)
  state = Math.imul(state ^ (state >>> 13), 3266489909)
  return (state ^ (state >>> 16)) >>> 0
}

const person = (text: string) => randomPortrait(seededNumbers(hash(text)))

const looksLike = (one: Portrait, other: Portrait) =>
  TONES[one.skin] === TONES[other.skin] ||
  one.hair === other.hair ||
  one.hairColor === other.hairColor ||
  one.background === other.background

/** Somebody who looks like none of the others. Nearly always found within a few tries. */
function stranger(seed: string, others: readonly Portrait[]) {
  let found = person(seed)
  for (let attempt = 1; attempt < 200; attempt++) {
    if (!others.some((other) => looksLike(found, other))) break
    found = person(`${seed}/${attempt}`)
  }
  return found
}

function seededPortrait(seed: string): Portrait {
  const first = FIRST[seed]
  if (first) return first
  if (!NUMBER.test(seed)) return person(seed)

  // Numbers often stand next to each other. An even one looks at nobody, except at the last one picked
  // by hand, and an odd one at both its neighbors, so none of them has to wait for a whole row.
  const number = Number(seed)
  if (number === 4) return stranger(seed, [seededPortrait("3")])
  if (number % 2 === 0) return person(seed)
  return stranger(seed, [seededPortrait(String(number - 1)), seededPortrait(String(number + 1))])
}

/**
 * The ID that belongs to a text: the same one for everybody, on every page and on a server. It is
 * worked out and not kept anywhere. The test has some IDs: they must never change.
 */
export const seededId = (seed: string) => encodePortrait(seededPortrait(seed))
