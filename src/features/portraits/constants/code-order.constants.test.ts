import { describe, expect, it } from "vitest"

import { CODE_ORDER } from "@/features/portraits/constants/code-order.constants"

type Order = Record<string, readonly string[]>

/**
 * The lists as shared links know them. After adding to the end of CODE_ORDER, add the same here, so
 * the addition is protected too. Never change what is already here.
 */
const SHARED: Order = Object.fromEntries(
  Object.entries({
    face: "round oval square heart",
    skin: "porcelain peach honey caramel cocoa espresso",
    hair: "bald buzz short spiky sideBraid afro bob bun ponytail lowPonytail braids long wavy extraLong sideSwept curly",
    hairColor: "black brown copper lightBrown blonde silver turquoise pink",
    eyes: "dot round lashes",
    eyeColor: "black brown hazel green blue gray",
    nose: "button long wide",
    beard: "none stubble mustache crescent goatee circle thin short full balbo braided long",
    glasses: "none round square tinted sun aviator",
    clothes:
      "sleeveless tee shirt overalls sweater turtleneck varsity jacket striped suit cape tactical armor ranger chainmail mantle spySuit sorceress kaftan gown",
    clothesColor: "white yellow pink turquoise red green navy black",
    background: "cream yellow pink lilac green turquoise blue coral sky",
    headwearColor: "white cream pink lilac turquoise red navy black yellow",
    earrings: "none stud hoop drop",
    necklace: "none medallion pearls pendant layered",
    hairpin: "none clip bow flower crown",
    accessoryColor: "pearl silver gold roseGold turquoise red",
    headwear:
      "none beanie cap fez bonnet turban hood headscarf bucket flatCap straw fedora pirate horned wizard starry dwarven",
    headphones: "none earbuds overEar",
    mouth: "smile flat smirk grin",
    height: "medium short tall",
    build: "average slim broad",
    bottoms: "trousers shorts skirt longSkirt wideLeg",
    bottomsColor: "denim white beige pink red green navy black",
    shoes: "sneakers sandals classic boots highTops",
    shoesColor: "white beige yellow pink red brown navy black"
  }).map(([part, options]) => [part, options.split(" ")])
)

const startsWith = (list: readonly string[], start: readonly string[]) =>
  start.every((item, index) => list[index] === item)

/** The lists in which something shared links rely on is gone, moved or pushed aside. */
function brokenLists(order: Order) {
  const broken = Object.entries(SHARED)
    .filter(([part, options]) => !startsWith(order[part] ?? [], options))
    .map(([part]) => part)
  return startsWith(Object.keys(order), Object.keys(SHARED)) ? broken : ["parts", ...broken]
}

describe("the order in portrait codes", () => {
  it("only ever grows at the end", () => {
    expect(
      brokenLists(CODE_ORDER),
      "Shared links would open another face. In code-order.constants.ts, put these lists back as they were and add what is new to the end. The order in the studio is in parts.constants.ts."
    ).toEqual([])
  })

  it("has one character for every option, and every option once", () => {
    for (const [part, options] of Object.entries(CODE_ORDER)) {
      expect(options.length, `${part} has more options than one character can hold`).toBeLessThan(
        37
      )
      expect(new Set(options).size, `${part} has an option twice`).toBe(options.length)
    }
  })

  it.each<[string, Order, string[]]>([
    ["an option at the end", { ...SHARED, nose: ["button", "long", "wide", "new"] }, []],
    ["a part at the end", { ...SHARED, pet: ["none", "cat"] }, []],
    ["an option in between", { ...SHARED, nose: ["button", "new", "long", "wide"] }, ["nose"]],
    ["options that moved", { ...SHARED, nose: ["long", "button", "wide"] }, ["nose"]],
    ["an option that is gone", { ...SHARED, nose: ["button", "long"] }, ["nose"]],
    ["a part in front", { pet: ["none"], ...SHARED }, ["parts"]]
  ])("notices what breaks links: %s", (_, order, broken) => {
    expect(brokenLists(order)).toEqual(broken)
  })
})
