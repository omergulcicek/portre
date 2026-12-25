import { PortraitCrown } from "@/features/portraits/components/PortraitCrown"
import { HAIRPIN_SPOTS } from "@/features/portraits/constants/hairpin.constants"
import { ACCESSORY_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitHairpinProps = {
  portrait: Portrait
}

/** Bent a little, like the head under them. */
const PINS = ["M-17 -5Q0 -10 17 -4", "M-14 5Q2 0 19 7"]

const PIN_SHINE = "M-12 -6.7Q-7 -8 -2 -7.8M-8 2.6Q-3 1.8 2 2.4"

/** The lock runs together under the pin and opens up again behind it. */
const PRESSED = {
  clip: "M-32 -9C-26 -9 -23 -8 -19 -6M-30 7C-25 7 -21 6 -17 5M21 -3C26 -2 29 0 32 3",
  bow: "M-36 -5C-32 -5 -29 -4 -26 -3M-34 6C-31 6 -28 5 -25 4",
  flower: "M-31 -7C-26 -7 -23 -6 -19 -4M-29 6C-25 6 -22 5 -18 4"
}

const BOW = {
  loop: "M-2 0C-6 -10 -19 -15 -23 -9C-25 -5 -25 5 -23 9C-19 14 -7 9 -2 0Z",
  tail: "M-1 2C-3 10 -8 16 -13 21L-7 21L-5 26C-1 19 2 11 3 3Z",
  folds: "M-7 -1C-11 -3 -15 -4 -18 -3M-7 2C-10 5 -13 6 -16 6",
  shine: "M-19 -9C-16 -10.5 -13 -9 -11 -7"
}

const PETALS = Array.from({ length: 9 }, (_, index) => index * 40)

export function PortraitHairpin({ portrait }: PortraitHairpinProps) {
  if (portrait.hairpin === "crown") {
    return <PortraitCrown hair={portrait.hair} color={portrait.accessoryColor} />
  }

  const spot = HAIRPIN_SPOTS[portrait.hair]
  if (portrait.hairpin === "none" || !spot) return null

  const [x, y, angle] = spot
  const { base, shade } = ACCESSORY_COLORS[portrait.accessoryColor]
  const line = {
    stroke: INK,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }
  const shine = { ...line, stroke: "#fff", strokeOpacity: 0.85 }

  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={PRESSED[portrait.hairpin]} {...line} strokeOpacity="0.35" strokeWidth="4.5" />
      {portrait.hairpin === "clip" &&
        PINS.map((pin) => (
          <g key={pin}>
            <path
              d={pin}
              transform="translate(1 4)"
              {...line}
              strokeOpacity="0.25"
              strokeWidth="7"
            />
            <path d={pin} {...line} strokeWidth="8" />
            <path d={pin} {...line} stroke={base} strokeWidth="3.6" />
          </g>
        ))}
      {portrait.hairpin === "clip" && <path d={PIN_SHINE} {...shine} strokeWidth="1.5" />}
      {portrait.hairpin === "bow" && (
        <g transform={`rotate(${-angle * 0.45})`}>
          <ellipse cy="5" rx="25" ry="12" fill={INK} opacity="0.2" />
          {["", "scale(-1 1)"].map((side) => (
            <path key={side} d={BOW.tail} transform={side} {...line} fill={shade} strokeWidth="4" />
          ))}
          {["", "scale(-1 1)"].map((side) => (
            <g key={side} transform={side}>
              <path d={BOW.loop} {...line} fill={base} strokeWidth="4" />
              <path d={BOW.folds} {...line} stroke={shade} strokeWidth="2.4" />
            </g>
          ))}
          <path d={BOW.shine} {...shine} strokeWidth="2" />
          <rect
            x="-5"
            y="-6"
            width="10"
            height="12"
            rx="4.5"
            {...line}
            fill={base}
            strokeWidth="4"
          />
        </g>
      )}
      {portrait.hairpin === "flower" && (
        <>
          <circle cx="1" cy="4" r="16" fill={INK} opacity="0.2" />
          {/* Outlined petals under plain ones: only the edge of the whole flower gets a dark line. */}
          {PETALS.map((turn) => (
            <ellipse
              key={turn}
              cy="-10"
              rx="4.6"
              ry="6.5"
              transform={`rotate(${turn})`}
              {...line}
              strokeWidth="7"
            />
          ))}
          {PETALS.map((turn) => (
            <ellipse
              key={turn}
              cy="-9.5"
              rx="4.2"
              ry="7"
              transform={`rotate(${turn})`}
              fill={base}
              stroke={shade}
              strokeWidth="1.6"
            />
          ))}
          <circle
            r="5.2"
            fill={portrait.accessoryColor === "gold" ? "#8a4f2e" : ACCESSORY_COLORS.gold.base}
            stroke={INK}
            strokeWidth="2.8"
          />
        </>
      )}
    </g>
  )
}
