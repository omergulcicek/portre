import { describe, expect, it } from "vitest"

import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait,
  randomPortrait
} from "@/features/portraits/helpers/portrait-code"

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
    "a012111000405200020",
    "a012111000405200020z",
    "a0121110004052000200-",
    "A0121110004052000200"
  ])("finds nobody for %s", (code) => {
    expect(decodePortrait(code)).toBeNull()
  })

  it("opens a longer code from a newer version, without the parts it does not know", () => {
    expect(decodePortrait("a012111000405200020000zz9")).toEqual(DEFAULT_PORTRAIT)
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

    expect(code({ mouth: "grin" })).toBe("a01211100040520002003")
    expect(decodePortrait("a01211100040520002003")).toEqual({ ...DEFAULT_PORTRAIT, mouth: "grin" })
    expect(decodePortrait("a0121110004052000200z")).toBeNull()
  })

  it("stores every part in one character", () => {
    expect(encodePortrait(DEFAULT_PORTRAIT)).toBe("a0121110004052000200")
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
    expect(decodePortrait("a0121110000052000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      clothes: "sleeveless"
    })
    expect(decodePortrait("a01c1110004052000200")).toEqual({ ...DEFAULT_PORTRAIT, hair: "wavy" })
    expect(decodePortrait("a0191110004052000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      hair: "lowPonytail"
    })
    expect(decodePortrait("a01d1110004052000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      hair: "extraLong"
    })
    expect(decodePortrait("a01e1110004052000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      hair: "sideSwept"
    })
    expect(decodePortrait("a0121110004052040200")).toEqual({
      ...DEFAULT_PORTRAIT,
      necklace: "layered"
    })
    expect(decodePortrait("a0121110004052000250")).toEqual({
      ...DEFAULT_PORTRAIT,
      headwear: "turban"
    })
    expect(decodePortrait("a0121110004052000230")).toEqual({ ...DEFAULT_PORTRAIT, headwear: "fez" })
    expect(decodePortrait("a0121110004752000200")).toEqual({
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
        "sideSwept"
      ]).not.toContain(portrait.hair)
      expect(["none", "beanie", "cap", "turban", "fez", "hood"]).toContain(portrait.headwear)
      expect(["none", "chain"]).toContain(portrait.necklace)
      expect(portrait).toMatchObject({ hairpin: "none" })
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
