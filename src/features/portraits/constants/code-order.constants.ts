import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

/**
 * The order a portrait code is written in: one character per part, the place of its option in the
 * list. Shared links depend on it, so only ever add to the end, both options and parts. Never remove,
 * move or rename anything here. What the studio shows, and in which order, is in parts.constants.ts.
 */
const LISTS = {
  face: ["round", "oval", "square", "heart"],
  skin: ["porcelain", "peach", "honey", "caramel", "cocoa", "espresso"],
  hair: [
    "bald",
    "buzz",
    "short",
    "spiky",
    "curly",
    "afro",
    "bob",
    "bun",
    "ponytail",
    "lowPonytail",
    "braids",
    "long",
    "wavy",
    "extraLong",
    "sideSwept"
  ],
  hairColor: ["black", "brown", "copper", "lightBrown", "blonde", "silver", "turquoise", "pink"],
  eyes: ["dot", "round", "lashes"],
  eyeColor: ["black", "brown", "hazel", "green", "blue", "gray"],
  nose: ["button", "long", "wide"],
  beard: ["none", "stubble", "mustache", "crescent", "goatee", "circle", "thin", "short", "full"],
  glasses: ["none", "round", "square", "tinted", "sun"],
  clothes: [
    "sleeveless",
    "tee",
    "shirt",
    "overalls",
    "sweater",
    "turtleneck",
    "varsity",
    "jacket",
    "striped",
    "suit"
  ],
  clothesColor: ["white", "yellow", "pink", "turquoise", "red", "green", "navy", "black"],
  background: ["cream", "yellow", "pink", "lilac", "green", "turquoise", "blue", "coral", "sky"],
  headwearColor: ["white", "cream", "pink", "lilac", "turquoise", "red", "navy", "black"],
  earrings: ["none", "stud", "hoop", "drop"],
  necklace: ["none", "chain", "pearls", "pendant", "layered"],
  hairpin: ["none", "clip", "bow", "flower", "crown"],
  accessoryColor: ["pearl", "silver", "gold", "roseGold", "turquoise", "red"],
  headwear: [
    "none",
    "beanie",
    "cap",
    "fez",
    "bonnet",
    "turban",
    "hood",
    "headscarf",
    "bucket",
    "flatCap"
  ],
  headphones: ["none", "earbuds", "overEar"],
  mouth: ["smile", "flat", "smirk", "grin"],
  height: ["medium", "short", "tall"],
  build: ["average", "slim", "broad"],
  bottoms: ["trousers", "shorts", "skirt", "longSkirt"],
  bottomsColor: ["denim", "white", "beige", "pink", "red", "green", "navy", "black"],
  shoes: ["sneakers", "sandals", "classic", "boots"],
  shoesColor: ["white", "beige", "yellow", "pink", "red", "brown", "navy", "black"]
} as const satisfies { [Part in PartName]: readonly Portrait[Part][] }

/** Options the studio shows but a code cannot hold yet. */
type Missing = {
  [Part in PartName]: Exclude<Portrait[Part], (typeof LISTS)[Part][number]>
}[PartName]

/** Does not compile while an option is missing, and the error names it: add it to the end above. */
export const CODE_ORDER: [Missing] extends [never]
  ? Record<PartName, readonly string[]>
  : { missing: Missing } = LISTS
