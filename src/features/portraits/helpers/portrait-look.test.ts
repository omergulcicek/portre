import { expect, it } from "vitest"

import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { codeOfLook, LOOK_EXAMPLE, lookList } from "@/features/portraits/helpers/portrait-look"

it("reads a portrait in words, and keeps the default for the rest", () => {
  expect(decodePortrait(codeOfLook(LOOK_EXAMPLE))).toEqual({
    ...DEFAULT_PORTRAIT,
    face: "oval",
    skin: "honey",
    hair: "wavy",
    hairColor: "brown",
    glasses: "round"
  })
})

it("forgives spaces and capitals, and leaves out what does not exist", () => {
  expect(codeOfLook(" Face: OVAL , haircolor:Black, tail:long, beard:purple,,")).toBe(
    codeOfLook("face:oval,hairColor:black")
  )
})

it("is nothing when no part of it is known", () => {
  for (const look of ["", "hello", "tail:long"]) expect(codeOfLook(look)).toBeUndefined()
})

it("lists what visitors can choose, and no costumes", () => {
  const list = lookList()
  expect(list.split("\n")).toHaveLength(26)
  expect(list).toContain("face: round, square, oval, heart")
  expect(list).not.toContain("kaftan")
  expect(codeOfLook("clothes:kaftan")).toBeUndefined()
})
