import { beforeAll, expect, it } from "vitest"

import { SIGNATURE_TRICKS } from "@/features/portraits/constants/signature-tricks.constants"
import {
  ALL_TRICKS,
  CALM_SIGNATURES,
  CALM_TRICKS
} from "@/features/portraits/constants/trick-order.constants"
import { nextTrick, openingTrick } from "@/features/portraits/helpers/next-trick"
import type { Shown } from "@/features/portraits/helpers/next-trick"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"

// The site loads the ready-made portraits before it opens one.
beforeAll(loadWardrobe)

const PLAIN = { ...DEFAULT_PORTRAIT, shoes: "classic" } as const

function play(
  count: number,
  portrait = DEFAULT_PORTRAIT,
  calm = false,
  shown: Shown = { seen: [] }
) {
  const names = []
  for (let turn = 0; turn < count; turn++) {
    const next = nextTrick(shown, portrait, calm)
    names.push(next.name)
    shown = next.shown
  }
  return { names, shown }
}

it.each([
  ["nothing special", {}, "balloon"],
  ["sneakers", { shoes: "sneakers" }, "ball"],
  ["a cap over sneakers", { headwear: "cap", shoes: "sneakers" }, "magic"],
  ["a suit", { clothes: "suit" }, "magic"],
  ["headphones over a suit", { headphones: "overEar", clothes: "suit" }, "halay"],
  ["a fez over a suit", { headwear: "fez", clothes: "suit" }, "halay"],
  ["a crown over headphones", { hairpin: "crown", headphones: "overEar" }, "royal"],
  ["a crown that a cap hides", { hairpin: "crown", headwear: "cap" }, "magic"],
  ["a headscarf, which nobody lifts", { headwear: "headscarf" }, "balloon"]
] as const)("opens with the trick for %s", (_, worn, trick) => {
  expect(openingTrick({ ...PLAIN, ...worn })).toBe(trick)
  expect(play(1, { ...PLAIN, ...worn }).names).toEqual([trick])
})

it("shows every trick once before one comes back, and never one twice in a row", () => {
  const { names } = play(ALL_TRICKS.length * 6)
  for (let round = 0; round < 6; round++) {
    const from = round * ALL_TRICKS.length
    expect(new Set(names.slice(from, from + ALL_TRICKS.length)).size).toBe(ALL_TRICKS.length)
  }
  names.slice(1).forEach((name, index) => expect(name).not.toBe(names[index]))
})

it("starts over with the trick of a new outfit, but not for a new color", () => {
  const { shown } = play(3)
  expect(
    nextTrick(shown, { ...DEFAULT_PORTRAIT, shoesColor: "red" }, false).shown.seen
  ).toHaveLength(4)
  const dressed = nextTrick(shown, { ...DEFAULT_PORTRAIT, headwear: "fez" }, false)
  expect(dressed.shown.seen).toEqual([dressed.name])
})

it("stays calm for visitors who asked for less motion", () => {
  const { names } = play(8, DEFAULT_PORTRAIT, true)
  expect(new Set(names)).toEqual(new Set(CALM_TRICKS))
})

it("gives a character only the trick of its own", () => {
  for (const [id, trick] of Object.entries(SIGNATURE_TRICKS)) {
    const portrait = decodePortrait(id) ?? DEFAULT_PORTRAIT
    expect(new Set(play(4, portrait).names), id).toEqual(new Set([trick]))
    const calm = play(4, portrait, true).names
    if (!CALM_SIGNATURES.includes(trick))
      calm.forEach((name) => expect(CALM_TRICKS).toContain(name))
  }
  expect(ALL_TRICKS).not.toContain("archery")
})
