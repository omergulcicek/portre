import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

/** These colors belong to the drawing, not to the interface, so they do not follow the theme. */
export const INK = "#211a27"

/** Headphones, earbuds, hair ties and cords. */
export const OFF_WHITE = "#f6f3ee"

/** Stronger than the pink of a background or a headscarf, so the bubble stands out from both. */
export const GUM = "#fb7ba8"

export type Tone = { base: string; shade: string }

/** Colors that hats, clothes, hair and jewelry have in common, so they match when worn together. */
const TURQUOISE: Tone = { base: "#2fb5b0", shade: "#1b827f" }
const RED: Tone = { base: "#e0574d", shade: "#aa3630" }
const PINK: Tone = { base: "#f29ab2", shade: "#cc6787" }
const NAVY: Tone = { base: "#445b93", shade: "#2f406b" }
const BLACK: Tone = { base: "#2f2a35", shade: "#5d5368" }
const WHITE: Tone = { base: "#fdfbf7", shade: "#b9bfcc" }
const CREAM = "#f7ead3"

/** Even steps from light to dark. The shade is also the blush, so it stays warm on dark skin. */
export const SKIN_TONES: Record<Portrait["skin"], Tone> = {
  porcelain: { base: "#fdd8c0", shade: "#f3a090" },
  peach: { base: "#fac8a2", shade: "#ee907b" },
  honey: { base: "#e5a975", shade: "#d06f54" },
  caramel: { base: "#c7885b", shade: "#ae5140" },
  cocoa: { base: "#a36948", shade: "#8a3d33" },
  espresso: { base: "#7e4f39", shade: "#642a2a" }
}

/** Black is lighter than black clothes, so hair stays visible on them. */
export const HAIR_COLORS: Record<Portrait["hairColor"], string> = {
  black: "#443a4a",
  brown: "#7a4b35",
  copper: "#c8623a",
  lightBrown: "#a87b52",
  blonde: "#f1c566",
  silver: "#c9c9d3",
  turquoise: TURQUOISE.base,
  pink: PINK.base
}

export const HEADWEAR_COLORS: Record<Portrait["headwearColor"], Tone> = {
  white: WHITE,
  cream: { base: CREAM, shade: "#d3b98f" },
  yellow: { base: "#f5bd42", shade: "#c9821f" },
  pink: PINK,
  lilac: { base: "#bba6e6", shade: "#8f76c4" },
  turquoise: TURQUOISE,
  red: RED,
  navy: NAVY,
  black: BLACK
}

type OwnColors = { [Part in PartName]?: Partial<Record<Portrait[Part], Partial<Portrait>>> }

const OWN_COLORS: OwnColors = {
  headwear: {
    fez: { headwearColor: "red" },
    turban: { headwearColor: "white" },
    pirate: { headwearColor: "red" },
    horned: { headwearColor: "yellow" },
    dwarven: { headwearColor: "yellow" },
    starry: { headwearColor: "lilac" }
  },
  clothes: {
    suit: { clothesColor: "black", bottomsColor: "black" },
    cape: { clothesColor: "red", bottomsColor: "navy" },
    ranger: { clothesColor: "green", bottomsColor: "black" },
    chainmail: { clothesColor: "yellow", bottomsColor: "black" },
    mantle: { clothesColor: "white", bottomsColor: "beige" },
    kaftan: { clothesColor: "red", bottomsColor: "red" },
    gown: { clothesColor: "green", bottomsColor: "green" },
    stage: { clothesColor: "red", bottomsColor: "black" },
    gala: { clothesColor: "navy", bottomsColor: "navy" },
    tactical: { clothesColor: "black", bottomsColor: "black" },
    spySuit: { clothesColor: "black", bottomsColor: "black" },
    sorceress: { clothesColor: "red", bottomsColor: "black" },
    armor: { clothesColor: "red", bottomsColor: "black" }
  },
  hairpin: { crown: { accessoryColor: "pearl" } }
}

/** The color an option is known for: picking it also picks that color, which stays free to change. */
export const ownColor = (part: PartName, option: string): Partial<Portrait> | undefined =>
  (OWN_COLORS[part] as Record<string, Partial<Portrait>> | undefined)?.[option]

export const ACCESSORY_COLORS: Record<Portrait["accessoryColor"], Tone> = {
  pearl: { base: "#fff7ea", shade: "#d9c4a8" },
  silver: { base: "#d3d8e2", shade: "#939bb0" },
  gold: { base: "#f5bd42", shade: "#c9821f" },
  roseGold: { base: "#e3a28f", shade: "#b56d5e" },
  turquoise: TURQUOISE,
  red: RED
}

/** The stones of a necklace. No metal and no fabric has this color, so they always stand out. */
export const AMETHYST = "#9b59d0"

/** The gem of a crown and its pearls, which stand out from the metal in every color. */
export const CROWN_STONES: Record<Portrait["accessoryColor"], { gem: string; pearl: string }> = {
  pearl: { gem: PINK.base, pearl: "#e9cfa6" },
  silver: { gem: "#4590cf", pearl: WHITE.base },
  gold: { gem: RED.base, pearl: "#fff7ea" },
  roseGold: { gem: TURQUOISE.base, pearl: "#fff7ea" },
  turquoise: { gem: "#f5bd42", pearl: "#fff7ea" },
  red: { gem: "#f5bd42", pearl: "#fff7ea" }
}

/** Black is a very dark brown, so the pupil still stands out. */
export const EYE_COLORS: Record<Portrait["eyeColor"], string> = {
  black: "#46302a",
  brown: "#80502f",
  hazel: "#ab8439",
  green: "#4f9a62",
  blue: "#4590cf",
  gray: "#83909d"
}

export const CLOTHES_COLORS: Record<Portrait["clothesColor"], string> = {
  white: WHITE.base,
  yellow: "#f6bf45",
  pink: PINK.base,
  turquoise: TURQUOISE.base,
  red: RED.base,
  green: "#5d9566",
  navy: NAVY.base,
  black: BLACK.base
}

export const BOTTOMS_COLORS: Record<Portrait["bottomsColor"], Tone> = {
  white: WHITE,
  beige: { base: "#dcc4a0", shade: "#b0936a" },
  pink: PINK,
  red: RED,
  green: { base: "#5d9566", shade: "#3f6c48" },
  denim: { base: "#5b86bf", shade: "#3d6090" },
  navy: NAVY,
  black: BLACK
}

export const SHOES_COLORS: Record<Portrait["shoesColor"], Tone> = {
  white: WHITE,
  beige: { base: "#dcc4a0", shade: "#b0936a" },
  yellow: { base: "#f6bf45", shade: "#c9821f" },
  pink: PINK,
  red: RED,
  brown: { base: "#8a5a3c", shade: "#5f3b28" },
  navy: NAVY,
  black: BLACK
}

/** Buttons, ribs and seams drawn on the fabric. Ink would disappear on black. */
export const clothesDetail = (color: Portrait["clothesColor"]) =>
  color === "black" ? "#a99fb3" : INK

/** The zigzag of a sweater and the stripes of a tee. */
export const clothesPattern = (color: Portrait["clothesColor"]) => {
  if (color === "white") return NAVY.base
  return color === "yellow" ? "#8a4f2e" : CREAM
}

/** Cream leather, a little darker next to a white body. */
export const varsitySleeves = (color: Portrait["clothesColor"]) =>
  color === "white" ? "#e3c99e" : CREAM

/** The top under overalls or an open jacket, in a color that stands apart from them. */
export const innerTop = (color: Portrait["clothesColor"]) =>
  color === "white" ? "#6d6478" : WHITE.base

/** Armor is always steel, and the chosen color goes to its cape. */
export const STEEL: Tone = { base: "#59647a", shade: "#d3d8e2" }

/** Worn on the road for years. The chosen color goes to the cloak over it. */
export const RANGER = {
  coat: "#5a5b45",
  seam: "#8d8e6c",
  tunic: "#74535f",
  lace: "#452f3a",
  leather: "#8a5a3c",
  cuff: "#8fa3b5"
}

/** Leather over steel links. The chosen color goes to the trim and the buckle. */
export const DWARVEN = {
  mail: "#7f8698",
  link: "#cdd3df",
  leather: "#6f4a35",
  seam: "#a97a55",
  tunic: "#7a3542"
}

/** Undyed wool, so a white cloak stands out from it. */
export const ROBE = { base: "#e4d8c0", shade: "#b9a888", belt: "#8a7a66" }

/** The gown of the Mona Lisa: its cloth, the border of the neckline and the silk of the lower sleeves. */
export const GOWN = {
  cloth: "#4f5138",
  fold: "#383a27",
  trim: "#b98a3f",
  sleeve: "#b5803a",
  sleeveFold: "#8a5c26"
}

/** The dress and the shawl of a star, and the stones around her neck and on her head. */
export const GALA = {
  cloth: "#7b4bd6",
  fold: "#5632a3",
  dot: "#ffd34d",
  stone: "#b9f0ea",
  crystal: "#ffffff",
  setting: "#dfe7f2",
  /** Darker than any hair of the studio, with a light on the curls. */
  hair: "#2b2530",
  lock: "#5b5168"
}

/** The jacket of a singer with its stones, the jewelry on the black collar, and the blond hair. */
export const STAGE = {
  cloth: "#d92b35",
  lapel: "#ee4149",
  sleeve: "#2f2a35",
  rib: "#5d5368",
  sequin: "#fff7ea",
  yoke: "#7a1f3d",
  blue: "#35a7e8",
  green: "#3fbf7f",
  crystal: "#dff3fb",
  gold: "#f5bd42",
  hair: "#f3e3b8",
  lock: "#c9aa6b"
}

/** The wide collar of a kaftan. */
export const FUR = { base: "#6b4532", shade: "#452a1e", light: "#96694d" }

/** What a sultan wears under and over his coat. The chosen color goes to the coat itself. */
export const KAFTAN = {
  silk: "#b52b3b",
  robe: "#9c2033",
  collar: "#7c1a2d",
  cloak: "#741a2c",
  gold: "#edb64c",
  goldShade: "#9c6722"
}

/** The tunic under a cape: a white one makes a dark cape stand out. */
export const capeTop = (color: Portrait["clothesColor"]) =>
  color === "navy" || color === "black" ? WHITE.base : NAVY.base

/** A tie that stands out from the jacket as well as from the white shirt. */
export const tieColor = (color: Portrait["clothesColor"]) =>
  color === "navy" || color === "black" ? RED.base : NAVY.base

/** Behind the ghost of Portre itself, and one of the backgrounds. White stands out on it in a small icon too. */
export const BRAND_BLUE = "#3f94e4"

export const BACKGROUND_COLORS: Record<Portrait["background"], string> = {
  turquoise: "#a5e3de",
  cream: "#f4e4c8",
  pink: "#f9c6cc",
  yellow: "#fde49a",
  lilac: "#dacdf4",
  green: "#cbe4b7",
  blue: BRAND_BLUE,
  coral: "#f58a72",
  sky: "#bbd9f8"
}
