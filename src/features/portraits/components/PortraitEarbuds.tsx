import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { INK, OFF_WHITE } from "@/features/portraits/constants/palette.constants"

type PortraitEarbudsProps = {
  /** Hair covers the other ear, and the earbud in it. */
  oneEar: boolean
}

/** Goes behind the face: only a slight bulge and the stem along the cheek stay outside the ear. */
export function PortraitEarbuds({ oneEar }: PortraitEarbudsProps) {
  return (oneEar ? SIDES.slice(0, 1) : SIDES).map((side) => (
    <path
      key={side}
      d="M-8 0A8 8 0 0 1 8 0V17A4 4 0 0 1 -3.5 17V8.5C-6 7 -8 4 -8 0Z"
      transform={`${side} translate(117 201) rotate(-12)`}
      fill={OFF_WHITE}
      stroke={INK}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  ))
}
