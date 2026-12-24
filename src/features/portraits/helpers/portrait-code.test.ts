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

  it("falls back to the default for a missing or broken code", () => {
    expect(decodePortrait(undefined)).toEqual(DEFAULT_PORTRAIT)
    expect(decodePortrait("nope")).toEqual(DEFAULT_PORTRAIT)
    expect(decodePortrait("azz")).toEqual(DEFAULT_PORTRAIT)
  })

  it("keeps the parts it can read from a short code", () => {
    expect(decodePortrait("b25")).toEqual({ ...DEFAULT_PORTRAIT, face: "square", skin: "espresso" })
  })

  it("keeps the face of links shared before new options were added", () => {
    expect(decodePortrait("b344423941201112347")).toEqual({
      face: "heart",
      skin: "cocoa",
      hair: "curly",
      hairColor: "blonde",
      eyes: "lashes",
      eyeColor: "green",
      nose: "button",
      beard: "goatee",
      glasses: "round",
      clothes: "shirt",
      clothesColor: "white",
      background: "yellow",
      headwearColor: "cream",
      earrings: "stud",
      necklace: "pearls",
      hairpin: "flower",
      accessoryColor: "turquoise",
      headwear: "headscarf",
      headphones: "none"
    })
    expect(decodePortrait("b25b702982653412300")).toEqual({
      face: "square",
      skin: "espresso",
      hair: "long",
      hairColor: "pink",
      eyes: "dot",
      eyeColor: "hazel",
      nose: "button",
      beard: "full",
      glasses: "square",
      clothes: "varsity",
      clothesColor: "green",
      background: "lilac",
      headwearColor: "turquoise",
      earrings: "stud",
      necklace: "pearls",
      hairpin: "flower",
      accessoryColor: "pearl",
      headwear: "none",
      headphones: "none"
    })
    expect(decodePortrait("b120615120465733130")).toEqual({
      face: "oval",
      skin: "honey",
      hair: "bald",
      hairColor: "turquoise",
      eyes: "round",
      eyeColor: "gray",
      nose: "long",
      beard: "mustache",
      glasses: "none",
      clothes: "sweater",
      clothesColor: "navy",
      background: "turquoise",
      headwearColor: "black",
      earrings: "drop",
      necklace: "pendant",
      hairpin: "clip",
      accessoryColor: "roseGold",
      headwear: "none",
      headphones: "none"
    })
  })

  it("stores every part in one character", () => {
    expect(encodePortrait(DEFAULT_PORTRAIT)).toBe("b0121110004052000200")
    expect(decodePortrait("b00a0110141552000222")).toMatchObject({
      hair: "braids",
      beard: "stubble",
      glasses: "sun",
      clothes: "tee",
      clothesColor: "green",
      headwear: "cap",
      headphones: "overEar"
    })
  })

  it("reads an option from its place in the list", () => {
    expect(decodePortrait("b0121110000052000200")).toEqual({
      ...DEFAULT_PORTRAIT,
      clothes: "sleeveless"
    })
    expect(decodePortrait("b01c")).toEqual({ ...DEFAULT_PORTRAIT, hair: "wavy" })
    expect(decodePortrait("b019")).toEqual({ ...DEFAULT_PORTRAIT, hair: "lowPonytail" })
    expect(decodePortrait("b01d")).toEqual({ ...DEFAULT_PORTRAIT, hair: "extraLong" })
    expect(decodePortrait("b01e")).toEqual({ ...DEFAULT_PORTRAIT, hair: "sideSwept" })
    expect(decodePortrait("b0121110004052040200")).toEqual({
      ...DEFAULT_PORTRAIT,
      necklace: "layered"
    })
    expect(decodePortrait("b0121110004052000250")).toEqual({
      ...DEFAULT_PORTRAIT,
      headwear: "turban"
    })
    expect(decodePortrait("b0121110004052000230")).toEqual({ ...DEFAULT_PORTRAIT, headwear: "fez" })
    expect(decodePortrait("b0121110004752000200")).toEqual({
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
})
