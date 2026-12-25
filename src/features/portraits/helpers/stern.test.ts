import { expect, it } from "vitest"

import { EXPRESSIONS, MOUTHS } from "@/features/portraits/constants/expressions.constants"
import { stern } from "@/features/portraits/helpers/stern"

it("narrows open eyes and leaves closed ones closed", () => {
  const { calm, happy } = EXPRESSIONS

  expect(stern(calm).eyeUpper).toBeGreaterThan(calm.eyeUpper)
  expect(stern(calm).eyeLower).toBeLessThan(calm.eyeLower)
  expect(stern(happy)).toMatchObject({
    eyeUpper: Math.max(happy.eyeUpper, -17),
    eyeLower: happy.eyeLower
  })
  expect(stern(EXPRESSIONS.blinking).eyeUpper).toBe(stern(EXPRESSIONS.blinking).eyeLower)
})

it("bends a straight mouth and keeps any other", () => {
  const straight = stern({ ...EXPRESSIONS.calm, ...MOUTHS.flat })

  expect(straight.mouthUpper).toBeGreaterThan(straight.mouthLeft)
  expect(stern(EXPRESSIONS.happy)).toMatchObject({
    mouthLeft: EXPRESSIONS.happy.mouthLeft,
    mouthLower: EXPRESSIONS.happy.mouthLower
  })
})
