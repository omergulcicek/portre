import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitSpikyProps = {
  color: Portrait["hairColor"]
}

/** Up from one sideburn, over the spikes, down to the other one and back along the forehead. */
const SHAPE =
  "M118 188C107 164 106 134 113 112C117 98 118 86 114 72C123 79 132 82 141 82C148 70 151 58 149 43C158 52 168 58 178 61C189 52 197 41 202 25C208 38 213 49 217 59C230 56 243 48 253 36C255 49 255 61 252 72C265 74 279 72 293 64C290 77 285 88 279 97C287 101 296 102 306 100C301 110 295 117 289 121C293 146 290 168 282 188C278 172 273 158 265 147C256 144 248 138 243 129C233 137 221 141 208 141C203 136 200 130 199 123C188 134 174 141 158 142C154 139 151 135 149 130C145 138 140 144 134 149C126 160 121 173 118 188Z"

/** From the forehead up into the spikes. */
const STRANDS =
  "M150 114C154 104 156 94 155 84M184 108C192 96 197 84 199 70M218 112C228 102 235 92 239 80M252 118C260 112 267 106 272 98"

/** Short hair combed up into sharp points, like flashes. */
export function PortraitSpiky({ color }: PortraitSpikyProps) {
  const line = {
    stroke: INK,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }

  return (
    <>
      <path d={SHAPE} fill={HAIR_COLORS[color]} {...line} strokeWidth="7" />
      <path d={STRANDS} fill="none" {...line} strokeOpacity="0.4" strokeWidth="5" />
    </>
  )
}
