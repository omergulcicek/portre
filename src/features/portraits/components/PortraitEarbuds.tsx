import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { INK, OFF_WHITE } from "@/features/portraits/constants/palette.constants"

type PortraitEarbudsProps = {
  /** Hair covers the other ear, and the earbud in it. */
  oneEar: boolean
}

export function PortraitEarbuds({ oneEar }: PortraitEarbudsProps) {
  return (oneEar ? SIDES.slice(0, 1) : SIDES).map((side) => (
    <path
      key={side}
      d="M106 192A10 10 0 0 1 126 191V208Q126 213 121 213Q116 213 116 208V202A10 10 0 0 1 106 192Z"
      transform={side}
      fill={OFF_WHITE}
      stroke={INK}
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
  ))
}
