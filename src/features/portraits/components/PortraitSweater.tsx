import {
  CLOTHES_COLORS,
  clothesDetail,
  INK,
  sweaterPattern
} from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitSweaterProps = {
  color: Portrait["clothesColor"]
  /** The outline of the body, to keep the pattern on the fabric. */
  clipId: string
}

/** A round of the yoke, `down` below the first one. It runs from shoulder to shoulder. */
const round = (down: number) =>
  `M66 ${330 + down}C132 ${372 + down} 268 ${372 + down} 334 ${330 + down}`

const COLLAR = "M164 316C172 344 228 344 236 316L248 318.5C240 358 160 358 152 318.5Z"

const RIBS =
  "M164 331L160 335M174 338L171 343M187 342L185 347M200 343V349M213 342L215 347M226 338L229 343M236 331L240 335"

/** A knitted sweater with a ribbed collar and a band of small diamonds around the yoke. */
export function PortraitSweater({ color, clipId }: PortraitSweaterProps) {
  const pattern = sweaterPattern(color)

  return (
    <>
      <g clipPath={`url(#${clipId})`} fill="none" stroke={pattern}>
        <path d={round(-4)} strokeWidth="2.5" />
        {/* Dashes in three rows, the outer two between those in the middle, make the stitches. */}
        <path d={round(0.5)} strokeWidth="3" strokeDasharray="4 8" />
        <path d={round(3.5)} strokeWidth="3" strokeDasharray="8 4" strokeDashoffset="10" />
        <path d={round(6.5)} strokeWidth="3" strokeDasharray="4 8" />
        <path d={round(11)} strokeWidth="2.5" />
      </g>
      <path
        d={COLLAR}
        fill={CLOTHES_COLORS[color]}
        stroke={INK}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path
        d={RIBS}
        fill="none"
        stroke={clothesDetail(color)}
        strokeOpacity="0.45"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </>
  )
}
