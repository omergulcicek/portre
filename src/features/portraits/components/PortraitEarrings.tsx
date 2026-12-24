import type { CSSProperties } from "react"

import { MIRROR } from "@/features/portraits/constants/drawing.constants"
import { ACCESSORY_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitEarringsProps = {
  earrings: Portrait["earrings"]
  color: Portrait["accessoryColor"]
  /** Hair covers the other ear. */
  oneEar: boolean
  /** A hoop goes through the lobe: half of it is behind the ear. */
  layer: "back" | "front"
  /** Hair that falls over the back layer. A hoop hangs in front of it, except for the lobe. */
  overHair: boolean
}

/** Where the lobe is pierced, on the left ear. Every shape below is drawn from there. */
const LOBE = "translate(114 212)"

/** A hoop is stiff and only follows a little. */
const SWAY: Partial<Record<Portrait["earrings"], number>> = { hoop: 0.4, drop: 1 }

const HOOP = {
  back: "M0 0C6 6 9 15 8 25C7 34 3 40 -3 41",
  belowLobe: "M7 12C8.6 16 8.5 21 8 25C7 34 3 40 -3 41",
  front:
    "M1 -2C-9 -1 -16 10 -16 22C-16 34 -10 43 -2 43C0 43 1 40 -1 39C-7 37 -10 30 -10 21C-10 12 -6 5 1 3C4 2 4 -2 1 -2Z",
  shade: "M-13.5 29C-12 36 -8 41 -2 41.5",
  shine: "M-13 18C-12.5 11 -9.5 5.5 -5 2.5"
}

const DROP = {
  hook: "M1 -2C-5 -2 -4 5 0 8",
  stem: "M0 9V23",
  body: "M0 21C3 29 5.5 34 5.5 39A5.5 5.5 0 0 1 -5.5 39C-5.5 34 -3 29 0 21Z",
  shade: "M3.3 36C4 40 2.5 42.5 -0.5 42.7",
  shine: "M-2.6 37.5C-2.5 35.5 -1.8 33.5 -1 31.5"
}

export function PortraitEarrings({
  earrings,
  color,
  oneEar,
  layer,
  overHair
}: PortraitEarringsProps) {
  if (earrings === "none" || (layer === "back" && earrings !== "hoop")) return null

  const { base, shade } = ACCESSORY_COLORS[color]
  const round = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  const shine = { stroke: "#fff", strokeOpacity: 0.85, fill: "none", ...round }
  // A dark line with a thinner one in color on top reads as an outlined wire.
  const wire = (d: string, ink: number, metal: number, tone: string) => (
    <g fill="none" {...round}>
      <path d={d} stroke={INK} strokeWidth={ink} />
      <path d={d} stroke={tone} strokeWidth={metal} />
    </g>
  )

  return ["left", "right"].slice(0, oneEar ? 1 : 2).map((side) => (
    <g key={side} transform={side === "right" ? `${MIRROR} ${LOBE}` : LOBE}>
      <g
        className={SWAY[earrings] === undefined ? undefined : `portrait-swing-${side}`}
        style={{ "--sway": SWAY[earrings] } as CSSProperties}
      >
        {/* At the tip of the lobe, so an earbud leaves it free. */}
        {earrings === "stud" && (
          <g transform="translate(-1 6)">
            <circle r="6.8" fill={shade} stroke={INK} strokeWidth="3" />
            <circle r="4" fill={base} />
            <path d="M-2.2 -1.2L-1 -2.2" {...shine} strokeWidth="1.8" />
          </g>
        )}
        {earrings === "hoop" && layer === "back" && wire(HOOP.back, 6.5, 2.5, shade)}
        {earrings === "hoop" && layer === "front" && (
          <>
            {overHair && wire(HOOP.belowLobe, 6.5, 2.5, shade)}
            <path d={HOOP.front} fill={base} stroke={INK} strokeWidth="3" {...round} />
            <path d={HOOP.shade} fill="none" stroke={shade} strokeWidth="2.2" {...round} />
            <path d={HOOP.shine} {...shine} strokeWidth="1.8" />
          </>
        )}
        {earrings === "drop" && (
          <>
            {wire(DROP.stem, 5, 1.8, shade)}
            {wire(DROP.hook, 5.5, 2.2, base)}
            <path d={DROP.body} fill={base} stroke={INK} strokeWidth="3" {...round} />
            <path d={DROP.shade} fill="none" stroke={shade} strokeWidth="2" {...round} />
            <path d={DROP.shine} {...shine} strokeWidth="1.6" />
            <circle cy="9" r="3" fill={base} stroke={INK} strokeWidth="2.5" />
          </>
        )}
      </g>
    </g>
  ))
}
