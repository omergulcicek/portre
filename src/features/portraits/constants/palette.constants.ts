import type { Portrait } from "@/features/portraits/types/portrait.types"

/** These colors belong to the drawing, not to the interface, so they do not follow the theme. */
export const INK = "#211a27"

/** Headphones, earbuds, hair ties and cords. */
export const OFF_WHITE = "#f6f3ee"

/** Stronger than the pink of a background or a headscarf, so the bubble stands out from both. */
export const GUM = "#fb7ba8"

type Tone = { base: string; shade: string }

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
  pink: PINK,
  lilac: { base: "#bba6e6", shade: "#8f76c4" },
  turquoise: TURQUOISE,
  red: RED,
  navy: NAVY,
  black: BLACK
}

/** Headwear with a color it is known for: picking it also picks that color, which stays free to change. */
export const HEADWEAR_OWN_COLORS: Record<string, Portrait["headwearColor"] | undefined> = {
  fez: "red",
  turban: "white"
}

export const ACCESSORY_COLORS: Record<Portrait["accessoryColor"], Tone> = {
  pearl: { base: "#fff7ea", shade: "#d9c4a8" },
  silver: { base: "#d3d8e2", shade: "#939bb0" },
  gold: { base: "#f5bd42", shade: "#c9821f" },
  roseGold: { base: "#e3a28f", shade: "#b56d5e" },
  turquoise: TURQUOISE,
  red: RED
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

/** Buttons, ribs and seams drawn on the fabric. Ink would disappear on black. */
export const clothesDetail = (color: Portrait["clothesColor"]) =>
  color === "black" ? "#a99fb3" : INK

/** The knitted band of a sweater. */
export const sweaterPattern = (color: Portrait["clothesColor"]) => {
  if (color === "white") return NAVY.base
  return color === "yellow" ? "#8a4f2e" : CREAM
}

/** Cream leather, a little darker next to a white body. */
export const varsitySleeves = (color: Portrait["clothesColor"]) =>
  color === "white" ? "#e3c99e" : CREAM

/** The top under overalls or an open jacket, in a color that stands apart from them. */
export const innerTop = (color: Portrait["clothesColor"]) =>
  color === "white" ? "#6d6478" : WHITE.base

export const BACKGROUND_COLORS: Record<Portrait["background"], string> = {
  turquoise: "#a5e3de",
  cream: "#f4e4c8",
  pink: "#f9c6cc",
  yellow: "#fde49a",
  lilac: "#dacdf4",
  green: "#cbe4b7"
}
