import { beforeAll, describe, expect, it } from "vitest"

import { CHARACTERS } from "@/features/portraits/constants/characters.constants"
import { isCostume } from "@/features/portraits/constants/costumes.constants"
import { BODY_PARTS } from "@/features/portraits/constants/parts.constants"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait,
  randomPortrait
} from "@/features/portraits/helpers/portrait-code"
import { portraitId } from "@/features/portraits/helpers/portrait-id"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { PartName } from "@/features/portraits/types/portrait.types"

// The site loads the ready-made portraits before it opens one.
beforeAll(loadWardrobe)

describe("portrait code", () => {
  it("gives the same portrait back", () => {
    for (let index = 0; index < 50; index++) {
      const portrait = randomPortrait()
      expect(decodePortrait(encodePortrait(portrait))).toEqual(portrait)
    }
  })

  it("opens the default portrait without a code", () => {
    expect(decodePortrait(undefined)).toEqual(DEFAULT_PORTRAIT)
    expect(decodePortrait("")).toEqual(DEFAULT_PORTRAIT)
  })

  it.each([
    "ahmet",
    "olmayan-kod",
    "123",
    "a",
    "a01zz11000405200020",
    "b0121110004052000200",
    "a012111000405600020",
    "a012111000405600020z",
    "a0121110004056000200-",
    "A0121110004052000200"
  ])("finds nobody for %s", (code) => {
    expect(decodePortrait(code)).toBeNull()
  })

  it("opens a longer code from a newer version, without the parts it does not know", () => {
    expect(decodePortrait("a012111000405600020000000000zz9")).toEqual(DEFAULT_PORTRAIT)
  })

  it("opens a code from before the mouths as it was, and writes it the same", () => {
    const old = "a1125111727617000220"
    const portrait = decodePortrait(old)

    expect(portrait).toMatchObject({
      beard: "short",
      headwear: "cap",
      mouth: "smile"
    })
    expect(portrait && encodePortrait(portrait)).toBe(old)
  })

  it("only makes a code longer for a mouth that was chosen", () => {
    const code = (changes: object) => encodePortrait({ ...DEFAULT_PORTRAIT, ...changes })

    expect(code({ mouth: "grin" })).toBe("a01211100040560002003")
    expect(decodePortrait("a01211100040560002003")).toEqual({ ...DEFAULT_PORTRAIT, mouth: "grin" })
    expect(decodePortrait("a0121110004056000200z")).toBeNull()
  })

  it("only makes a code longer for a body that was chosen", () => {
    const code = (changes: object) => encodePortrait({ ...DEFAULT_PORTRAIT, ...changes })

    expect(encodePortrait(DEFAULT_PORTRAIT)).toHaveLength(20)
    expect(code({ height: "tall" })).toBe("a012111000405600020002")
    expect(code({ shoesColor: "black" })).toBe("a01211100040560002000000007")
    expect(decodePortrait("a01211100040560002000000007")).toMatchObject({ shoesColor: "black" })
  })

  it("leaves the body alone when it shuffles, so the code stays short", () => {
    for (let index = 0; index < 50; index++) {
      const portrait = randomPortrait()
      expect(encodePortrait(portrait).length).toBeLessThanOrEqual(21)
      for (const part of BODY_PARTS) expect(portrait[part]).toBe(DEFAULT_PORTRAIT[part])
    }
  })

  it("stores every part in one character", () => {
    expect(encodePortrait(DEFAULT_PORTRAIT)).toBe("a0121110004056000200")
    expect(decodePortrait("a00a0110141552000222")).toMatchObject({
      hair: "braids",
      beard: "stubble",
      glasses: "sun",
      clothes: "tee",
      clothesColor: "green",
      headwear: "cap",
      headphones: "overEar"
    })
  })

  it("reads an option from its place in the stored list", () => {
    expect(decodePortrait("a0121110000056000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      clothes: "sleeveless"
    })
    expect(decodePortrait("a01c1110004056000200")).toEqual({ ...DEFAULT_PORTRAIT, hair: "wavy" })
    expect(decodePortrait("a0191110004056000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      hair: "lowPonytail"
    })
    expect(decodePortrait("a01d1110004056000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      hair: "extraLong"
    })
    expect(decodePortrait("a01e1110004056000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      hair: "sideSwept"
    })
    expect(decodePortrait("a0121110004056040200")).toEqual({
      ...DEFAULT_PORTRAIT,
      necklace: "layered"
    })
    expect(decodePortrait("a0121110004056000250")).toEqual({
      ...DEFAULT_PORTRAIT,
      headwear: "turban"
    })
    expect(decodePortrait("a0121110004056000230")).toEqual({ ...DEFAULT_PORTRAIT, headwear: "fez" })
    expect(decodePortrait("a0121110004756000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      clothesColor: "black"
    })
  })

  it("shuffles a beard only with parts that suit it", () => {
    const bearded = Array.from({ length: 500 }, () => randomPortrait()).filter(
      ({ beard }) => beard !== "none"
    )

    expect(bearded.length).toBeGreaterThan(0)
    for (const portrait of bearded) {
      expect([
        "long",
        "bun",
        "bob",
        "braids",
        "ponytail",
        "wavy",
        "extraLong",
        "sideSwept",
        "sideBraid"
      ]).not.toContain(portrait.hair)
      expect([
        "none",
        "beanie",
        "cap",
        "flatCap",
        "bucket",
        "fedora",
        "straw",
        "turban",
        "fez",
        "hood"
      ]).toContain(portrait.headwear)
      expect(["none", "pendant"]).toContain(portrait.necklace)
      expect(["none", "crown"]).toContain(portrait.hairpin)
    }
  })

  it("shuffles bare shoulders only without a beard and without a headscarf", () => {
    const sleeveless = Array.from({ length: 800 }, () => randomPortrait()).filter(
      ({ clothes }) => clothes === "sleeveless"
    )

    expect(sleeveless.length).toBeGreaterThan(0)
    for (const portrait of sleeveless) {
      expect(portrait.beard).toBe("none")
      expect(portrait.headwear).not.toBe("headscarf")
    }
  })

  it("shuffles every mouth", () => {
    const portraits = Array.from({ length: 1000 }, () => randomPortrait())
    expect(new Set(portraits.map(({ mouth }) => mouth)).size).toBe(4)
  })
})

it("knows nobody else by a name, not even the brand", () => {
  expect(decodePortrait("brand")).toBeNull()
  expect(decodePortrait("Asya")).toBeNull()
})

it("knows every ready-made portrait by its name", () => {
  for (const [id, code] of Object.entries(CHARACTERS)) {
    const portrait = decodePortrait(id)
    expect(portrait).not.toBeNull()
    expect(portrait && encodePortrait(portrait)).toBe(code)
    expect(portrait && portraitId(portrait)).toBe(id)
  }
  expect(decodePortrait("constructor")).toBeNull()
  expect(portraitId(DEFAULT_PORTRAIT)).toBe(encodePortrait(DEFAULT_PORTRAIT))
})

it("shuffles no costumes", () => {
  for (let index = 0; index < 1000; index++) {
    const worn = Object.entries(randomPortrait()) as [PartName, string][]
    expect(worn.filter(([part, option]) => isCostume(part, option))).toEqual([])
  }
})

it("leaves a costume to the name it belongs to", () => {
  const sultan = decodePortrait("fatih-sultan-mehmet")
  if (!sultan) throw new Error("He is gone")
  expect(sultan.clothes).toBe("kaftan")

  expect(decodePortrait(encodePortrait(sultan))).toMatchObject({ clothes: "jacket" })
  expect(decodePortrait(encodePortrait(sultan))?.character).toBeUndefined()
  expect(decodePortrait("michael-jackson")?.hair).toBe("curly")
  expect(decodePortrait("a01f1110004056000200")?.hair).toBe("lowPonytail")
})
