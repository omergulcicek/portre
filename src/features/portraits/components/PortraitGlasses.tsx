import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitGlassesProps = {
  glasses: Portrait["glasses"]
  /** Dark ones, instead of the color of the style. */
  lenses?: string
  /** Headwear that covers the ears also covers the arms. */
  arms: boolean
  /** The glow colors the skin behind the eyes, so the eyes themselves stay clear. */
  layer: "glow" | "frame"
}

type Style = {
  /** The left lens. The right one is its mirror image. */
  lens: string
  bridge: string
  frame: string
  width: number
  /** See-through, not solid: the eyes behind the lens still show the expression. */
  tint?: string
  opacity?: number
  glow?: number
}

const STYLES: Record<Exclude<Portrait["glasses"], "none">, Style> = {
  round: {
    lens: "M137 197A29 28 0 1 1 195 197A29 28 0 1 1 137 197Z",
    bridge: "M195 194Q200 189 205 194",
    frame: INK,
    width: 6
  },
  square: {
    lens: "M149 169H183Q195 169 195 181V213Q195 225 183 225H149Q137 225 137 213V181Q137 169 149 169Z",
    bridge: "M195 194Q200 189 205 194",
    frame: INK,
    width: 6
  },
  tinted: {
    lens: "M136 196A29 29 0 1 1 194 196A29 29 0 1 1 136 196Z",
    bridge: "M194 193Q200 188 206 193",
    frame: "#171d3a",
    width: 6,
    tint: "#ff8a0f",
    opacity: 0.14,
    glow: 0.5
  },
  aviator: {
    lens: "M141 172H187Q196 172 195 182C193 213 183 227 165 227C146 227 135 213 132 183Q131 172 141 172Z",
    bridge: "M194 178H206M194 188Q200 184 206 188",
    frame: INK,
    width: 5,
    tint: "#e0433f",
    opacity: 0.2,
    glow: 0.5
  },
  sun: {
    lens: "M138 170H187Q197 170 196 181C195 214 186 232 166 232C145 232 134 214 131 180Q130 170 138 170Z",
    bridge: "M195 180H205",
    frame: INK,
    width: 8,
    tint: "#8674c2",
    opacity: 0.55
  }
}

export function PortraitGlasses({ glasses, lenses, arms, layer }: PortraitGlassesProps) {
  if (glasses === "none") return null

  const { lens, bridge, frame, width, tint, opacity, glow } = STYLES[glasses]

  if (layer === "glow") {
    if (!glow) return null

    return SIDES.map((side) => (
      <path key={side} d={lens} transform={side} fill={tint} fillOpacity={glow} />
    ))
  }

  return (
    <g fill="none" stroke={frame} strokeLinecap="round" strokeLinejoin="round" strokeWidth="6">
      {SIDES.map((side) => (
        <g key={side} transform={side}>
          {tint && (
            <path
              d={lens}
              fill={lenses ?? tint}
              fillOpacity={lenses ? 0.9 : opacity}
              stroke="none"
            />
          )}
          <path d={lens} strokeWidth={width} />
          {arms && <path d={tint ? "M132 192L124 190" : "M137 194L124 190"} />}
        </g>
      ))}
      {glasses === "sun" && (
        <path
          d="M145 196L157 182M213 196L225 182"
          stroke="#fff"
          strokeOpacity="0.75"
          strokeWidth="5"
        />
      )}
      <path d={bridge} strokeWidth={glasses === "sun" ? 9 : width} />
    </g>
  )
}
