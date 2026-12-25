import { BodyLegs } from "@/features/portraits/components/BodyLegs"
import { BODY_LINE } from "@/features/portraits/constants/body.constants"
import { BACKGROUND_COLORS } from "@/features/portraits/constants/palette.constants"
import { bodySize } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type ShoesPreviewProps = {
  portrait: Portrait
  className?: string
}

/** The same for everybody, so the shoes are as large as they can be. Long legs end above the boots. */
const SIZE = bodySize({ height: "tall", build: "average" })
const SIDE = 2 * SIZE.half + 5
const VIEW = { x: -SIDE / 2, y: 4.5 - SIDE }

/**
 * Only the feet, from close up: on a whole body the shoes are too small to tell apart. The legs are bare,
 * or black shoes would run into black trousers and a long skirt would cover them.
 */
export function ShoesPreview({ portrait, className }: ShoesPreviewProps) {
  return (
    <svg viewBox={`${VIEW.x} ${VIEW.y} ${SIDE} ${SIDE}`} className={className} aria-hidden>
      <rect {...VIEW} width={SIDE} height={SIDE} fill={BACKGROUND_COLORS[portrait.background]} />
      <g {...BODY_LINE}>
        <BodyLegs portrait={{ ...portrait, clothes: "tee", bottoms: "shorts" }} size={SIZE} />
      </g>
    </svg>
  )
}
