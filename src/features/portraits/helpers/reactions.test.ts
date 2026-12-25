import { expect, it } from "vitest"

import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import {
  answerChange,
  chooseFace,
  mayStart,
  momentAlone
} from "@/features/portraits/helpers/reactions"
import type { Portrait } from "@/features/portraits/types/portrait.types"

const plain: Portrait = {
  ...DEFAULT_PORTRAIT,
  hair: "short",
  headwear: "none",
  headwearColor: "pink",
  glasses: "none",
  earrings: "none",
  necklace: "none"
}
const change = (after: Partial<Portrait>, before: Partial<Portrait> = {}) =>
  answerChange({ ...plain, ...before }, { ...plain, ...before, ...after })

it("puts holding before clicking, copying and choosing", () => {
  expect(mayStart("hold", "click")).toBe(true)
  expect(mayStart("click", "hold")).toBe(false)
  expect(mayStart("click", "copy")).toBe(true)
  expect(mayStart("copy", "click")).toBe(false)
  expect(mayStart("choice", "copy")).toBe(false)
  expect(mayStart("choice", "choice")).toBe(true)
  expect(mayStart("choice", null)).toBe(true)
})

it("shows a reaction before the hover smile, and that before its own moments", () => {
  const alone = { expression: "groove" } as const
  expect(chooseFace({ expression: "wink" }, true, alone).expression).toBe("wink")
  expect(chooseFace(null, true, alone).expression).toBe("smile")
  expect(chooseFace(null, false, alone).expression).toBe("groove")
  expect(chooseFace(null, false, null).expression).toBe("calm")
})

it.each([
  [{ hair: "long" }, "smile", "up"],
  [{ headwear: "beanie" }, "smile", "up"],
  [{ headwear: "fez", headwearColor: "red" }, "smile", "up"],
  [{ hairpin: "crown", accessoryColor: "pearl" }, "smile", "up"],
  [{ clothes: "suit", clothesColor: "black" }, "calm", "down"],
  [{ glasses: "round" }, "curious", "inward"],
  [{ clothes: "varsity" }, "calm", "down"],
  [{ necklace: "pearls" }, "calm", "down"],
  [{ earrings: "hoop" }, "calm", "aside"],
  [{ headphones: "overEar" }, "calm", "aside"],
  [{ hairColor: "pink" }, "calm", "up"]
] as const)("looks at what was picked: %o", (after, expression, look) => {
  expect(change(after)).toMatchObject({ kind: "choice", expression, look })
})

it("only looks when something is taken off", () => {
  expect(change({ glasses: "none" }, { glasses: "sun" })).toMatchObject({
    expression: "calm",
    look: "inward"
  })
  expect(change({ headwear: "none" }, { headwear: "cap" })).toMatchObject({
    expression: "calm",
    look: "up"
  })
})

it("answers a hairstyle that takes the headscarf off as a hairstyle", () => {
  expect(change({ hair: "long", headwear: "none" }, { headwear: "headscarf" })).toMatchObject({
    expression: "smile",
    look: "up"
  })
})

it("looks at the accessory that has the new color", () => {
  const color = { accessoryColor: "red" } as const
  expect(change(color, { earrings: "stud", necklace: "pendant" })?.look).toBe("aside")
  expect(change(color, { necklace: "pendant" })?.look).toBe("down")
})

it("smiles once at a whole new portrait, and does nothing when nothing changed", () => {
  const step = change({ hair: "long", skin: "cocoa", eyes: "dot" })
  expect(step).toMatchObject({ expression: "smile" })
  expect(step?.look).toBeUndefined()
  expect(change({})).toBeNull()
})

it("moves to the music for a while, closes its eyes, and takes a break", () => {
  const faces = Array.from({ length: 5 }, (_, turn) => momentAlone(turn, true).face?.expression)
  expect(faces).toEqual([undefined, "groove", "blissful", "groove", undefined])
  expect(momentAlone(5, true)).toEqual(momentAlone(0, true))
})
