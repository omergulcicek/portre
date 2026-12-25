import { expect, it } from "vitest"

import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { whyUnavailable } from "@/features/portraits/helpers/why-unavailable"
import type { PartName, Portrait } from "@/features/portraits/types/portrait.types"

it.each<[PartName, Partial<Portrait>, ReturnType<typeof whyUnavailable>]>([
  ["headwearColor", {}, "noHeadwear"],
  ["headwearColor", { headwear: "fez" }, undefined],
  ["accessoryColor", {}, "noJewelry"],
  ["accessoryColor", { hairpin: "bow" }, undefined],
  ["accessoryColor", { hairpin: "bow", headwear: "cap" }, "noJewelry"],
  ["accessoryColor", { earrings: "stud", headwear: "headscarf" }, "headscarf"],
  ["hairpin", { hair: "buzz", hairpin: "bow" }, "shortHair"],
  ["hairpin", { hair: "bald", headwear: "beanie" }, "headwear"],
  ["hairpin", { hair: "short" }, undefined],
  ["hairpin", { hair: "buzz", hairpin: "crown" }, undefined],
  ["hairpin", { hair: "bald", hairpin: "crown" }, undefined],
  ["hairpin", { hair: "bald" }, undefined],
  ["hairpin", { hair: "long", hairpin: "crown", headwear: "cap" }, "headwear"],
  ["accessoryColor", { hairpin: "crown", hair: "bald" }, undefined],
  ["hairpin", { hair: "long", headwear: "bucket" }, "headwear"],
  ["hairpin", { hair: "long", headwear: "flatCap" }, "headwear"],
  ["accessoryColor", { hairpin: "bow", hair: "bald" }, "noJewelry"],
  ["clothes", { headwear: "hood" }, "headwear"],
  ["clothesColor", { headwear: "hood" }, "headwear"],
  ["necklace", { headwear: "hood" }, "headwear"],
  ["beard", { headwear: "hood" }, undefined],
  ["headphones", { headphones: "earbuds", headwear: "hood" }, "headwear"],
  ["headphones", { headphones: "overEar", headwear: "hood" }, undefined],
  ["earrings", { headphones: "overEar" }, undefined],
  ["headphones", { headphones: "earbuds", headwear: "headscarf" }, "headscarf"],
  ["headphones", { headphones: "overEar", headwear: "headscarf" }, undefined],
  ["eyeColor", { eyes: "dot" }, "dotEyes"],
  ["hairColor", { hair: "bald" }, "noHair"],
  ["hairColor", { hair: "bald", beard: "short" }, undefined],
  ["hairColor", { headwear: "bonnet" }, "headwear"],
  ["hairColor", { headwear: "headscarf", beard: "goatee" }, "headscarf"],
  ["hair", { headwear: "headscarf" }, undefined],
  ["bottoms", {}, undefined],
  ["bottoms", { clothes: "overalls" }, "overalls"],
  ["bottomsColor", { clothes: "overalls" }, "overalls"],
  ["bottoms", { clothes: "overalls", headwear: "hood" }, undefined],
  ["shoes", { clothes: "overalls" }, undefined]
])("%s with %o: %s", (part, changes, reason) => {
  expect(whyUnavailable(part, { ...DEFAULT_PORTRAIT, ...changes })).toBe(reason)
})
