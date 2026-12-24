import { CALM_MOUTH, MOUTHS } from "@/features/portraits/constants/expressions.constants"
import type { Expression } from "@/features/portraits/constants/expressions.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

const FIELDS = Object.keys(CALM_MOUTH) as (keyof typeof CALM_MOUTH)[]

/** Puts the chosen mouth on an expression that leaves the mouth at rest. The others keep their own. */
export function restMouth(expression: Expression, mouth: Portrait["mouth"]): Expression {
  const atRest = FIELDS.every((field) => expression[field] === CALM_MOUTH[field])
  return atRest ? { ...expression, ...MOUTHS[mouth] } : expression
}
