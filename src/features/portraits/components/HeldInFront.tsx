import { HeldItem } from "@/features/portraits/components/HeldItem"
import { BODY_LINE, BODY_SCALE } from "@/features/portraits/constants/body.constants"
import { HELD } from "@/features/portraits/constants/held.constants"
import type { Holding } from "@/features/portraits/constants/held.constants"
import { SKIN_TONES } from "@/features/portraits/constants/palette.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

export type HeldInFrontProps = {
  portrait: Portrait
  holding: Holding
}

/** The long things once more, with the hand around them, on top of the hair and the sleeves. */
export function HeldInFront({ portrait, holding }: HeldInFrontProps) {
  const { x, y, length } = bodySize(portrait).arm
  return (["left", "right"] as const).map((side) => {
    const name = holding[side]
    if (!name || !("front" in HELD[name])) return null
    return (
      <g
        key={side}
        {...BODY_LINE}
        transform={`translate(200 ${feetLine(portrait.height)}) scale(${side === "left" ? -BODY_SCALE : BODY_SCALE} ${BODY_SCALE})`}
      >
        <g className={`portrait-arm-${side}`} style={{ transformOrigin: `${x}px ${y}px` }}>
          <g transform={`translate(${x + 2} ${y + length})`}>
            <g className={`portrait-held-${side}`}>
              <HeldItem name={name} />
            </g>
            <circle r="3.2" fill={SKIN_TONES[portrait.skin].base} />
          </g>
        </g>
      </g>
    )
  })
}
