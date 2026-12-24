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
  clothes: ["sleeveless", "tee", "shirt", "overalls", "sweater", "turtleneck", "varsity", "jacket"],
  clothesColor: ["white", "yellow", "pink", "turquoise", "red", "green", "navy", "black"],
  background: ["cream", "yellow", "pink", "lilac", "green", "turquoise"],
  headwearColor: ["white", "cream", "pink", "lilac", "turquoise", "red", "navy", "black"],
  earrings: ["none", "stud", "hoop", "drop"],
  necklace: ["none", "chain", "pearls", "pendant", "layered"],
  hairpin: ["none", "clip", "bow", "flower"],
  accessoryColor: ["pearl", "silver", "gold", "roseGold", "turquoise", "red"],
  headwear: ["none", "beanie", "cap", "fez", "bonnet", "turban", "hood", "headscarf"],
  headphones: ["none", "earbuds", "overEar"]
} as const
