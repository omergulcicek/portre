import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { CLOTHES_COLORS, INK, tieColor } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitSuitProps = {
  color: Portrait["clothesColor"]
}

/** The left half. The right one is its mirror image. */
const FRONT = "M164 316C98 330 62 356 62 420H196L160 306Z"

/** Long and narrow, with a notch, down to the button below the frame. */
const LAPEL = "M160 306L196 420L138 355L150 342L130 337C132 321 144 311 160 306Z"

const SHIRT_COLLAR = "M163 304L200 331L183 356L156 322Z"

const TIE = {
  blade: "M193 344L182 420H218L207 344Z",
  knot: "M187 327H213L207 347H193Z"
}

/** A buttoned suit jacket over a white shirt and a tie. */
export function PortraitSuit({ color }: PortraitSuitProps) {
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  }
  const tie = { ...line, fill: tieColor(color), strokeWidth: 6 }

  return (
    <>
      <path d={TIE.blade} {...tie} />
      {SIDES.map((side) => (
        <path
          key={side}
          d={SHIRT_COLLAR}
          transform={side}
          fill={CLOTHES_COLORS.white}
          {...line}
          strokeWidth="6"
        />
      ))}
      <path d={TIE.knot} {...tie} />
      {SIDES.map((side) => (
        <g key={side} transform={side} fill={CLOTHES_COLORS[color]} {...line}>
          <path d={FRONT} />
          <path d={LAPEL} />
        </g>
      ))}
    </>
  )
}
