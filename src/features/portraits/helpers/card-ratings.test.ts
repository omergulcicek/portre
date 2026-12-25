import { expect, it } from "vitest"

import { CHARACTERS } from "@/features/portraits/constants/characters.constants"
import { cardRatings } from "@/features/portraits/helpers/card-ratings"
import { encodePortrait, randomPortrait } from "@/features/portraits/helpers/portrait-code"

it("gives the same code the same ratings, on every machine", () => {
  expect(cardRatings("a0181110003422003500")).toEqual(cardRatings("a0181110003422003500"))
  expect(cardRatings("a0181110003422003500")).toMatchInlineSnapshot(`
    {
      "rating": 77,
      "stats": [
        75,
        68,
        73,
        92,
        77,
        77,
      ],
    }
  `)
})

it("gives different people different ratings", () => {
  const people = Object.values(CHARACTERS)
  const all = people.map((code) => cardRatings(code).stats.join(" "))
  expect(new Set(all).size).toBe(people.length)
})

it("always makes a gold card that adds up", () => {
  for (let i = 0; i < 2000; i++) {
    const { rating, stats } = cardRatings(encodePortrait(randomPortrait()))
    for (const stat of stats) {
      expect(stat).toBeGreaterThanOrEqual(60)
      expect(stat).toBeLessThanOrEqual(94)
    }
    expect(rating).toBeGreaterThanOrEqual(75)
    expect(rating).toBeLessThanOrEqual(89)
    expect(rating).toBe(Math.round(stats.reduce((sum, stat) => sum + stat, 0) / 6))
  }
})
