import { CROWN_SPOTS } from "@/features/portraits/constants/hairpin.constants"
import {
  ACCESSORY_COLORS,
  CROWN_STONES,
  INK
} from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitCrownProps = {
  hair: Portrait["hair"]
  color: Portrait["accessoryColor"]
}

/** Five slim points on a band that follows the curve of the head, drawn around the middle of the band. */
const POINTS =
  "M-60 15L-68 -10Q-56 -2 -47 -1Q-41 -12 -39 -26Q-29 -13 -19 -11Q-6 -21 0 -38Q6 -21 19 -11Q29 -13 39 -26Q41 -12 47 -1Q56 -2 68 -10L60 15Q0 -17 -60 15Z"
const BAND = "M-62 9Q0 -23 62 9L59 19Q0 -11 -59 19Z"
const BAND_SHADE = "M-54 14Q0 -12 54 14"
const PEARLS = [
  [-69, -13, 5],
  [-39.5, -30, 5.5],
  [0, -42, 6.5],
  [39.5, -30, 5.5],
  [69, -13, 5]
] as const
const STONE = "M0 -14.5L8 -4L0 6.5L-8 -4Z"

/** Sits on top of the head, so it needs no hair to hold it. */
export function PortraitCrown({ hair, color }: PortraitCrownProps) {
  const { base, shade } = ACCESSORY_COLORS[color]
  const [x, y, angle] = CROWN_SPOTS[hair]
  const stone = CROWN_STONES[color]
  const line = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const }

  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M-50 19Q0 -4 50 19" fill="none" stroke={INK} strokeOpacity="0.2" strokeWidth="7" />
      <path d={POINTS} fill={base} {...line} />
      <path d="M0 -27L6 -15.5Q0 -17 -6 -15.5Z" fill={shade} />
      <path d={BAND} fill={base} {...line} />
      <path d={BAND_SHADE} fill="none" stroke={shade} strokeWidth="2.5" />
      {PEARLS.map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill={stone.pearl} stroke={INK} strokeWidth="4" />
      ))}
      <path d={STONE} fill={stone.gem} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path
        d="M-3 -4.5L0 -8.5"
        stroke="#fff"
        strokeOpacity="0.85"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  )
}
