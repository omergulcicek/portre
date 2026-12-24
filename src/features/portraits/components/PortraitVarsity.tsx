import { SIDES } from "@/features/portraits/constants/drawing.constants"
import {
  CLOTHES_COLORS,
  INK,
  varsitySleeves
} from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitVarsityProps = {
  color: Portrait["clothesColor"]
}

/** The left half, open over a top. The right one is its mirror image. */
const FRONT = "M164 316C98 330 62 356 62 420H188L186 356Z"
const SLEEVE = "M122 328C94 338 62 360 62 420H108C102 392 106 356 122 328Z"

/** The knitted band around the neck, down to the first snap. */
const COLLAR =
  "M165 302C156 305 151 311 152 318C158 336 168 350 184 363L194 349C183 339 174 325 170 307Z"
const STRIPES = "M156.5 313C163 331 173 345 187 358M161 309C167 326 177 341 190.5 353"

export function PortraitVarsity({ color }: PortraitVarsityProps) {
  const fill = CLOTHES_COLORS[color]
  const sleeves = varsitySleeves(color)
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  }

  return SIDES.map((side) => (
    <g key={side} transform={side}>
      <path d={FRONT} fill={fill} {...line} />
      <path d={SLEEVE} fill={sleeves} {...line} />
      <path d={COLLAR} fill={fill} {...line} />
      <path d={STRIPES} fill="none" {...line} stroke={sleeves} strokeWidth="2.5" />
      <circle cx="173" cy="367" r="4.5" fill={sleeves} stroke={INK} strokeWidth="2.5" />
    </g>
  ))
}
