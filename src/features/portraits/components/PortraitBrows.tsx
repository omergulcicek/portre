import { CALM } from "@/features/portraits/constants/expressions.constants"
import type { Expression } from "@/features/portraits/constants/expressions.constants"
import { INK } from "@/features/portraits/constants/palette.constants"

type PortraitBrowsProps = {
  expression: Expression
  /** How far the brows can rise, from 0 to 1. Low hairlines leave them less room. */
  room: number
  /** One line instead of two. */
  joined?: boolean
  strong?: boolean
}

export function PortraitBrows({
  expression,
  room,
  joined = false,
  strong = false
}: PortraitBrowsProps) {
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

  const between = joined ? `Q200 ${((c ?? 0) + (d ?? 0)) / 2 + 5} 218 ${d}` : `M218 ${d}`

  return (
    <path
      d={`M148 ${a}Q165 ${b} 182 ${c}${between}Q235 ${e} 252 ${f}`}
      fill="none"
      stroke={INK}
      strokeWidth={strong ? 10 : 7}
      strokeLinecap="round"
    />
  )
}
