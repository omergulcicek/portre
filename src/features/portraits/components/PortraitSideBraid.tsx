import { HAIR_COLORS, INK, OFF_WHITE } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitSideBraidProps = {
  color: Portrait["hairColor"]
  /** Only the braid itself, where a hood covers the head. */
  braidOnly?: boolean
}

/** Combed from a parting on one side to the other ear, where the braid starts. */
const TOP =
  "M118 192C100 114 146 66 202 66C262 66 304 112 299 176C298 196 306 212 307 232C306 246 298 254 286 254C274 253 267 244 268 230C274 214 277 196 273 178C268 160 254 148 236 142C206 136 178 128 162 106C154 134 128 154 118 192Z"

const TOP_STRANDS =
  "M182 88C216 92 262 108 282 152M206 112C238 118 268 134 285 176M289 194C294 208 293 220 289 234"

const TUFT = "M253 402C247 416 249 430 262 442C276 432 281 416 274 402Z"

/** Plump crossings from the ear down to the tie, by turns from the right and from the left. */
const CROSSINGS = Array.from({ length: 11 }, (_, index) => {
  const way = index / 10
  const side = index % 2 ? -1 : 1
  const middle = 284 - 38 * way + 16 * way * way
  const size = 1 - 0.28 * way

  return `translate(${(middle + side * 10.5 * size).toFixed(1)} ${(254 + 136 * way).toFixed(1)}) rotate(${-side * 42}) scale(${size.toFixed(2)})`
})

/** One thick braid over a shoulder. */
export function PortraitSideBraid({ color, braidOnly = false }: PortraitSideBraidProps) {
  const style = {
    fill: HAIR_COLORS[color],
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  }

  return (
    <>
      <path d={TUFT} {...style} />
      {CROSSINGS.map((place) => (
        <ellipse key={place} rx="23.5" ry="15.5" transform={place} {...style} strokeWidth="6" />
      ))}
      <rect
        x="248"
        y="394"
        width="32"
        height="15"
        rx="7"
        {...style}
        fill={OFF_WHITE}
        strokeWidth="6"
      />
      {!braidOnly && (
        <>
          <path d={TOP} {...style} />
          <path d={TOP_STRANDS} {...style} fill="none" strokeOpacity="0.4" strokeWidth="5" />
        </>
      )}
    </>
  )
}
