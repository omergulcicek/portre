import { MIRROR, SIDES } from "@/features/portraits/constants/drawing.constants"
import type { Expression } from "@/features/portraits/constants/expressions.constants"

type PortraitEyeShadowProps = {
  expression: Expression
  /** Next to the brow, and next to the eye. */
  colors: readonly [string, string]
}

/** Two bands of color up to the brows. They go behind the eyes, and follow the lids when those close. */
export function PortraitEyeShadow({ expression: e, colors }: PortraitEyeShadowProps) {
  return SIDES.map((side) => {
    const wink = side === MIRROR ? e.wink : 0
    const upper = e.eyeUpper + (-16 - e.eyeUpper) * wink
    const lower = e.eyeLower + (-16 - e.eyeLower) * wink
    const corner = e.eyeCorner + (6 - e.eyeCorner) * wink
    // Straight behind an open eye, and along the line of a closed one.
    const shut = 1 - Math.min(1, Math.max(0, (lower - upper) / 40))
    const y = 197 + corner
    const bend = 197 + corner + (upper - corner) * shut
    const lid = (top: number, wing: number) =>
      `M183 ${y}C184 ${top + 12} 172 ${top} 154 ${top}C140 ${top} 130 ${top + 5} ${wing} ${top + 12}Q134 ${y - 8} 149 ${y}C149 ${bend} 183 ${bend} 183 ${y}Z`

    return (
      <g key={side} transform={side}>
        <path d={lid(157, 118)} fill={colors[0]} />
        <path d={lid(168, 124)} fill={colors[1]} />
      </g>
    )
  })
}
