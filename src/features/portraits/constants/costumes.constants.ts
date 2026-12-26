import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

/**
 * Drawn for one of the ready-made portraits, and only that one wears it. The studio never offers a
 * costume. Whoever changes something about the character gets the plain option next to it instead.
 */
const COSTUMES = {
  hair: { curly: "lowPonytail" },
  beard: { balbo: "circle", braided: "goatee" },
  glasses: { aviator: "tinted" },
  clothes: {
    tactical: "turtleneck",
    spySuit: "turtleneck",
    sorceress: "jacket",
    ranger: "jacket",
    chainmail: "sweater",
    mantle: "sweater",
    kaftan: "jacket",
    gown: "sweater",
    stage: "jacket",
    gala: "sleeveless",
    cape: "sweater",
    armor: "tee"
  },
  headwear: { pirate: "none", horned: "none", dwarven: "none", wizard: "none", starry: "none" }
} as const satisfies { [TPart in PartName]?: Partial<Record<Portrait[TPart], Portrait[TPart]>> }

type Costumes = typeof COSTUMES

/** The options of a part that nobody can choose. */
export type Costume<TPart extends PartName> = TPart extends keyof Costumes
  ? keyof Costumes[TPart]
  : never

const plainFor = (part: PartName, option: string) =>
  (COSTUMES as Partial<Record<PartName, Partial<Record<string, string>>>>)[part]?.[option]

export const isCostume = (part: PartName, option: string) => plainFor(part, option) !== undefined

/** The same face in plain clothes. The portrait itself when it wears no costume. */
export function withoutCostume(portrait: Portrait): Portrait {
  const plain = (Object.keys(COSTUMES) as (keyof Costumes)[]).flatMap((part) => {
    const option = plainFor(part, portrait[part])
    return option ? [[part, option]] : []
  })
  return plain.length > 0
    ? { ...portrait, ...Object.fromEntries(plain), character: undefined }
    : portrait
}
