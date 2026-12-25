import { TORSO } from "@/features/portraits/constants/drawing.constants"
import {
  CLOTHES_COLORS,
  clothesDetail,
  clothesPattern,
  INK
} from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitSweaterProps = {
  color: Portrait["clothesColor"]
  /** The outline of the body, to keep the pattern on the fabric. */
  clipId: string
}

/** A zigzag around the yoke, from shoulder to shoulder. */
const ZIGZAG =
  "M69 331L76 346L84 339L92 353L100 345L108 359L116 351L124 364L132 354L141 367L149 357L158 369L166 359L174 371L183 361L192 372L200 361L208 372L217 361L226 371L234 359L242 369L251 357L259 367L268 354L276 364L284 351L292 359L300 345L308 353L316 339L324 346L331 331"

const COLLAR = "M164 316C172 344 228 344 236 316L248 318.5C240 358 160 358 152 318.5Z"

const RIBS =
  "M164 331L160 335M174 338L171 343M187 342L185 347M200 343V349M213 342L215 347M226 338L229 343M236 331L240 335"

/** A knitted sweater with a ribbed collar and a zigzag around the yoke. */
export function PortraitSweater({ color, clipId }: PortraitSweaterProps) {
  return (
    <>
      <path
        d={ZIGZAG}
        clipPath={`url(#${clipId})`}
        fill="none"
        stroke={clothesPattern(color)}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* The outline comes after the pattern, or the pattern runs over it at the shoulders. */}
      <path d={TORSO} fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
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
