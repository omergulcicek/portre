import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

type Look = { [Part in PartName]?: readonly Portrait[Part][] }

// An option that is listed more than once comes up more often. The shuffle already leaves an
// optional part off half the time, so these come on top of that.
const HEADPHONES = ["none", "none", "none", "none", "earbuds", "overEar"] as const

/**
 * Parts that go well together. Only the shuffle reads these: by hand, visitors can combine
 * anything. A part that is missing here can take any of its options.
 */
export const LOOKS: readonly [Look, Look] = [
  {
    hair: ["bald", "buzz", "short", "spiky", "curly", "afro", "lowPonytail"],
    eyes: ["round", "dot"],
    earrings: ["none"],
    necklace: ["none", "chain"],
    clothes: ["tee", "shirt", "overalls", "sweater", "turtleneck", "varsity", "jacket"],
    hairpin: ["none"],
    headwear: [
      ...(["none", "none", "none", "none", "none", "none", "none", "none"] as const),
      ...(["beanie", "beanie", "cap", "cap", "hood", "hood", "turban", "fez"] as const)
    ],
    headphones: HEADPHONES
  },
  {
    hair: [
      "curly",
      "long",
      "bun",
      "bob",
      "braids",
      "afro",
      "ponytail",
      "wavy",
      "lowPonytail",
      "extraLong",
      "sideSwept"
    ],
    beard: ["none"],
    headwear: [
      ...(["none", "none", "none", "none", "none", "none"] as const),
      ...(["headscarf", "headscarf", "beanie", "cap", "hood", "bonnet"] as const)
    ],
    headphones: HEADPHONES
  }
]
