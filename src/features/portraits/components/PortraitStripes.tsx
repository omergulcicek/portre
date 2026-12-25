import { TORSO } from "@/features/portraits/constants/drawing.constants"
import { clothesPattern, INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitStripesProps = {
  color: Portrait["clothesColor"]
  /** The outline of the body, to keep the stripes on the fabric. */
  clipId: string
}

/** Around the body, so they hang lower in the middle. The first one leaves the neckline free. */
const STRIPES = [338, 355, 372, 389].map((y) => `M50 ${y}Q200 ${y + 32} 350 ${y}`).join("")

/** The stripes of a sailor shirt. */
export function PortraitStripes({ color, clipId }: PortraitStripesProps) {
  return (
    <>
      <path
        d={STRIPES}
        clipPath={`url(#${clipId})`}
        fill="none"
        stroke={clothesPattern(color)}
        strokeWidth="6.5"
      />
      {/* The outline comes after the pattern, or the pattern runs over it at the shoulders. */}
      <path d={TORSO} fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
    </>
  )
}
