import type { Expression } from "@/features/portraits/constants/expressions.constants"

/** The face that is `amount` (0 to 1) of the way from one expression to another. */
export function mixExpressions(from: Expression, to: Expression, amount: number) {
  const mixed = { ...to }
  for (const key of Object.keys(to) as (keyof Expression)[]) {
    mixed[key] = from[key] + (to[key] - from[key]) * amount
  }
  return mixed
}
