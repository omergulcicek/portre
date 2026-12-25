/**
 * Every choice a portrait is made of, in the order the studio shows it: from the least to the most
 * (short to long hair, light to heavy clothes) and colors from light to dark, but those of hair and
 * eyes from dark to light. Put a new option in its place in that order, not at the end.
 *
 * This order is free to change. A portrait code reads its own one, in code-order.constants.ts, where
 * a new option or part always goes at the end.
 */
export const PARTS = {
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
  mouth: ["flat", "smile", "smirk", "grin"],
  beard: ["none", "stubble", "mustache", "crescent", "goatee", "circle", "thin", "short", "full"],
  glasses: ["none", "round", "square", "tinted", "sun"],
  clothes: [
    "sleeveless",
    "tee",
    "striped",
    "shirt",
    "overalls",
    "sweater",
    "turtleneck",
    "varsity",
    "jacket",
    "suit"
  ],
  clothesColor: ["white", "yellow", "pink", "turquoise", "red", "green", "navy", "black"],
  // The strong ones come last: a pastel goes with any clothes, and they do not.
  background: ["cream", "yellow", "pink", "lilac", "sky", "green", "turquoise", "blue", "coral"],
  headwearColor: ["white", "cream", "pink", "lilac", "turquoise", "red", "navy", "black"],
  earrings: ["none", "stud", "hoop", "drop"],
  necklace: ["none", "chain", "pearls", "pendant", "layered"],
  hairpin: ["none", "clip", "bow", "flower", "crown"],
  accessoryColor: ["pearl", "silver", "gold", "roseGold", "turquoise", "red"],
  headwear: [
    "none",
    "beanie",
    "cap",
    "flatCap",
    "bucket",
    "fez",
    "bonnet",
    "turban",
    "hood",
    "headscarf"
  ],
  headphones: ["none", "earbuds", "overEar"],
  height: ["short", "medium", "tall"],
  build: ["slim", "average", "broad"],
  bottoms: ["shorts", "skirt", "longSkirt", "trousers"],
  bottomsColor: ["white", "beige", "pink", "red", "green", "denim", "navy", "black"],
  shoes: ["sandals", "classic", "sneakers", "boots"],
  shoesColor: ["white", "beige", "yellow", "pink", "red", "brown", "navy", "black"]
} as const

/** Only the full body shows these. The shuffle leaves them alone, or every code would get longer. */
export const BODY_PARTS = [
  "height",
  "build",
  "bottoms",
  "bottomsColor",
  "shoes",
  "shoesColor"
] as const satisfies readonly (keyof typeof PARTS)[]
