import { expect, it } from "vitest"

import { CALM, EXPRESSIONS, MOUTHS } from "@/features/portraits/constants/expressions.constants"
import type { Expression } from "@/features/portraits/constants/expressions.constants"
import { restMouth } from "@/features/portraits/helpers/rest-mouth"

it("rests on the chosen mouth", () => {
  expect(restMouth(EXPRESSIONS.calm, "grin")).toEqual({ ...CALM, ...MOUTHS.grin })
  expect(restMouth(EXPRESSIONS.curious, "flat")).toEqual({ ...EXPRESSIONS.curious, ...MOUTHS.flat })
  expect(restMouth(EXPRESSIONS.calm, "smile")).toEqual(EXPRESSIONS.calm)
})

it("leaves every reaction its own mouth", () => {
  const { calm, curious, ...reactions } = EXPRESSIONS
  expect(calm.mouthWidth).toBe(curious.mouthWidth)
  for (const reaction of Object.values<Expression>(reactions)) {
    expect(restMouth(reaction, "grin")).toBe(reaction)
  }
})
