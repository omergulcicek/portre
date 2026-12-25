import { expect, it } from "vitest"

import { EXPRESSIONS, MOUTHS } from "@/features/portraits/constants/expressions.constants"
import { halfSmile } from "@/features/portraits/helpers/half-smile"

it("smiles on one side only, and leaves other expressions as they are", () => {
  const atRest = halfSmile({ ...EXPRESSIONS.calm, ...MOUTHS.smirk })

  expect(atRest.mouthRight).toBeLessThan(atRest.mouthLeft)
  expect(atRest.mouthWave).toBeGreaterThan(0)
  expect(halfSmile(EXPRESSIONS.happy)).toEqual(EXPRESSIONS.happy)
})
