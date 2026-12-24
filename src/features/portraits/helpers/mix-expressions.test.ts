import { expect, it } from "vitest"

import { EXPRESSIONS } from "@/features/portraits/constants/expressions.constants"
import { mixExpressions } from "@/features/portraits/helpers/mix-expressions"

it("starts at one expression, ends at the other and passes through the middle", () => {
  const { calm, happy } = EXPRESSIONS

  expect(mixExpressions(calm, happy, 0)).toEqual(calm)
  expect(mixExpressions(calm, happy, 1)).toEqual(happy)
  expect(mixExpressions(calm, happy, 0.5).mouthWidth).toBe((calm.mouthWidth + happy.mouthWidth) / 2)
})
