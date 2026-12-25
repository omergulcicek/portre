import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitSideSweptProps = {
  color: Portrait["hairColor"]
  layer: "back" | "front"
}

/** What is thrown behind the shoulder: a narrow strip next to the neck. */
const BACK = "M124 200C126 244 146 280 146 340H300V200Z"

/** From the parting over the forehead, across one ear and down over that shoulder, in one piece. */
const FRONT =
  "M118 198C122 176 130 155 142 136C148 126 155 117 163 110C178 129 208 127 232 134C258 142 272 158 275 184C277 206 274 224 266 242C256 264 238 280 236 304C234 326 248 340 248 362C248 372 246 380 242 392C243 408 262 418 288 418C314 418 333 408 334 392C346 362 340 340 332 320C324 300 344 284 340 258C336 236 314 226 311 204C309 186 300 176 297 156C290 96 256 57 204 57C150 57 111 96 110 150C109 168 112 184 118 198Z"

const STRANDS =
  "M182 86C214 92 254 100 276 138M298 226C290 250 270 268 270 292C270 316 288 326 284 352M312 254C318 276 300 290 304 312"

/** Long hair parted at one side, nearly all of it in front of the other shoulder. */
export function PortraitSideSwept({ color, layer }: PortraitSideSweptProps) {
  const style = {
    fill: HAIR_COLORS[color],
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  }

  if (layer === "back") return <path d={BACK} {...style} />

  return (
    <>
      <path d={FRONT} {...style} />
      <path d={STRANDS} {...style} fill="none" strokeOpacity="0.4" strokeWidth="5" />
    </>
  )
}
