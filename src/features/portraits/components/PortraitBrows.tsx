import { CALM } from "@/features/portraits/constants/expressions.constants"
import type { Expression } from "@/features/portraits/constants/expressions.constants"
import { INK } from "@/features/portraits/constants/palette.constants"

type PortraitBrowsProps = {
  expression: Expression
  /** How far the brows can rise, from 0 to 1. Low hairlines leave them less room. */
  room: number
}

export function PortraitBrows({ expression, room }: PortraitBrowsProps) {
  const [a, b, c, d, e, f] = (
    [
      "leftBrowOuter",
      "leftBrowMiddle",
      "leftBrowInner",
      "rightBrowInner",
      "rightBrowMiddle",
      "rightBrowOuter"
    ] as const
  ).map((key) => {
    const move = expression[key] - CALM[key]
    return CALM[key] + (move < 0 ? move * room : move)
  })

  return (
    <path
      d={`M148 ${a}Q165 ${b} 182 ${c}M218 ${d}Q235 ${e} 252 ${f}`}
      fill="none"
      stroke={INK}
      strokeWidth="7"
      strokeLinecap="round"
    />
  )
}
