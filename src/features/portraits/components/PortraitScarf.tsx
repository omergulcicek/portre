import { HEADWEAR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { puff } from "@/features/portraits/helpers/puff"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitScarfProps = {
  color: Portrait["headwearColor"]
  /** How full of air the cheeks are, from 0 to 1. */
  cheeks: number
}

const FABRIC =
  "M200 66C138 66 108 112 109 180C109 230 114 262 106 290C101 310 92 326 80 342C112 362 158 370 200 368C242 370 288 362 320 342C308 326 299 310 294 290C286 262 291 230 291 180C292 112 262 66 200 66Z"

/** Around the face. Full cheeks push it outwards. */
const OPENING =
  "M200 110C162 110 141 142 140 188C139 236 168 275 200 277C232 275 261 236 260 188C259 142 238 110 200 110Z"

const UNDERCAP =
  "M141 172C146 134 168 110 200 110C232 110 254 134 259 172C250 144 230 129 200 129C170 129 150 144 141 172Z"

/** Falls over the shoulders, with one side crossing the chest over the other. */
export function PortraitScarf({ color, cheeks }: PortraitScarfProps) {
  const { base, shade } = HEADWEAR_COLORS[color]
  const line = { stroke: INK, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }

  return (
    <g>
      <path d={UNDERCAP} fill={shade} {...line} strokeWidth="5" />
      <path
        d={`${FABRIC}${puff(OPENING, cheeks)}`}
        fill={base}
        fillRule="evenodd"
        {...line}
        strokeWidth="7"
      />
      {/* It starts at the edge of the opening, so it moves out with it. */}
      <path
        d={puff("M252 230C250 276 212 318 98 330", cheeks * 0.6)}
        fill="none"
        {...line}
        strokeWidth="6"
      />
      <path
        d="M272 262C260 312 214 342 150 352M286 296C276 326 256 344 226 356M146 252C152 268 162 280 176 290M126 158C130 122 148 96 176 86M124 250C124 274 122 290 114 306"
        fill="none"
        {...line}
        stroke={shade}
        strokeWidth="6"
      />
    </g>
  )
}
