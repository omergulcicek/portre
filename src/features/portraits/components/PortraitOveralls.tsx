import { SIDES } from "@/features/portraits/constants/drawing.constants"
import {
  ACCESSORY_COLORS,
  CLOTHES_COLORS,
  clothesDetail,
  INK
} from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitOverallsProps = {
  color: Portrait["clothesColor"]
}

const STRAP = "M128 325L151 318L172 360L150 366Z"
const BIB = "M148 354Q148 350 152 350H248Q252 350 252 354L258 420H142Z"

/** Two straps with metal buttons and the top of the bib, over a plain top. */
export function PortraitOveralls({ color }: PortraitOverallsProps) {
  const fill = CLOTHES_COLORS[color]
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  }

  return (
    <>
      {SIDES.map((side) => (
        <path key={side} d={STRAP} transform={side} fill={fill} {...line} />
      ))}
      <path d={BIB} fill={fill} {...line} />
      <path
        d="M176 361H224"
        fill="none"
        stroke={clothesDetail(color)}
        strokeWidth="2.5"
        strokeDasharray="6 5"
        strokeOpacity="0.6"
      />
      {[163, 237].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="362"
          r="5.5"
          fill={ACCESSORY_COLORS.gold.base}
          stroke={INK}
          strokeWidth="3.5"
        />
      ))}
    </>
  )
}
