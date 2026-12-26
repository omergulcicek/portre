import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"
import type { TrickName } from "@/features/portraits/types/trick.types"

/** The trick that goes with something worn. The most striking thing wins, so it comes first. */
export const TRICK_FOR: readonly {
  [Part in PartName]: {
    part: Part
    options: readonly Portrait[Part][]
    trick: TrickName
  }
}[PartName][] = [
  { part: "hairpin", options: ["crown"], trick: "royal" },
  { part: "headwear", options: ["fez"], trick: "halay" },
  { part: "headphones", options: ["earbuds", "overEar"], trick: "halay" },
  { part: "clothes", options: ["suit", "cape"], trick: "magic" },
  {
    part: "headwear",
    options: [
      "cap",
      "flatCap",
      "bucket",
      "fedora",
      "straw",
      "pirate",
      "horned",
      "dwarven",
      "wizard",
      "starry"
    ],
    trick: "magic"
  },
  // Everybody starts with sneakers, so they come last.
  { part: "shoes", options: ["sneakers", "highTops"], trick: "ball" }
]

/** The first one is for a character who wears nothing special. */
export const ALL_TRICKS: readonly TrickName[] = ["balloon", "ball", "magic", "halay", "royal"]

/** Without jumps or flights, for visitors who asked for less motion. */
export const CALM_TRICKS: readonly TrickName[] = ["royal", "magic"]

/** The signature tricks that are calm too. */
export const CALM_SIGNATURES: readonly TrickName[] = [
  "tongueOut",
  "ringSign",
  "longLashes",
  "lensGlow",
  "radiance",
  "feather",
  "roseScent",
  "painting",
  "brushwork",
  "cubism"
]
