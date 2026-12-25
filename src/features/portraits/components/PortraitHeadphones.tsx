import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { INK, OFF_WHITE } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitHeadphonesProps = {
  clothes: Portrait["clothes"]
  /** A headscarf is wide at the neck, so the band goes around the outside of the fabric. */
  overScarf: boolean
  /** There is no neck, so the band goes up behind the chin. */
  fullBody: boolean
  /** In front of the hair or the scarf, or behind the head and whatever hangs from it. */
  layer: "back" | "front"
  /** A full beard hangs over the band. The cups are below it. */
  band?: boolean
  clipId: string
}

/** The left half, from the cup up to where it goes behind the neck, the collar or the scarf. */
const BANDS = {
  neck: "M131 322C130 306 146 296 176 293",
  chin: "M131 322C130 304 144 288 172 268",
  collar: "M131 322C131 312 138 307 158 305",
  scarf: "M124 322C108 317 97 306 97 292"
}

/** The rest of the turn, behind the scarf. */
const SCARF_TURN = "C97 279 106 271 122 268"

const CUSHION = "#6d6478"

/** Over-ear headphones, resting around the neck with a cup on each collarbone. */
export function PortraitHeadphones({
  clothes,
  overScarf,
  fullBody,
  layer,
  band = true,
  clipId
}: PortraitHeadphonesProps) {
  const collar = clothes === "turtleneck"
  const scarf = layer === "front" ? BANDS.scarf : BANDS.scarf + SCARF_TURN
  const path = overScarf ? scarf : BANDS[fullBody ? "chin" : collar ? "collar" : "neck"]
  const line = { stroke: INK, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }

  return (
    <>
      {/* The band ends at the outline of the neck, as if it goes on around the back. */}
      <clipPath id={clipId}>
        <rect width={overScarf || fullBody ? 200 : collar ? 148 : 165} height="400" />
      </clipPath>
      {SIDES.map((side) => (
        <g key={side} transform={side}>
          {band && (
            <g clipPath={`url(#${clipId})`} fill="none" {...line}>
              <path d={path} strokeWidth="19" strokeLinecap="butt" />
              <path d={path} stroke={OFF_WHITE} strokeWidth="7" />
            </g>
          )}
          <g transform="translate(129 341) rotate(-20)" fill={OFF_WHITE} {...line}>
            <rect x="0" y="-22" width="27" height="42" rx="11" fill={CUSHION} strokeWidth="6" />
            <ellipse cx="-5" rx="19" ry="27" strokeWidth="7" />
            <ellipse cx="-7" rx="7" ry="13" fill={CUSHION} stroke="none" />
          </g>
        </g>
      ))}
    </>
  )
}
