import { TRICK_GROUND } from "@/features/portraits/constants/body.constants"
import { INK } from "@/features/portraits/constants/palette.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type CubistRoomProps = {
  /** Its `data-prop`. */
  name: string
  height: Portrait["height"]
}

/** Large planes in warm colors, over the whole background of a bust or of a full body. */
export function CubistRoom({ name, height }: CubistRoomProps) {
  return (
    <g clipPath={`url(#${TRICK_GROUND})`}>
      <g data-prop={name} opacity="0">
        <g
          transform={`translate(-200 ${-feetLine(height)})`}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        >
          <path d="M-200 -100H600V800H-200Z" fill="#d9a441" />
          <path d="M-200 -100H90L60 210L-200 260Z" fill="#b5652f" />
          <path d="M60 210L200 240L205 800H-200V260Z" fill="#6f7f45" />
          <path d="M600 -100H330L300 170L600 250Z" fill="#e6c367" />
          <path d="M300 170L600 250V800H205L200 240Z" fill="#8c4a35" />
          <path d="M330 178L600 250V430L340 330Z" fill="#c98438" />
        </g>
      </g>
    </g>
  )
}
