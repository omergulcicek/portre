import { PortraitBraid } from "@/features/portraits/components/PortraitBraid"
import { PortraitSideBraid } from "@/features/portraits/components/PortraitSideBraid"
import { SIDES, TORSO } from "@/features/portraits/constants/drawing.constants"
import { HOOD_GIVE, HOOD_OPENING } from "@/features/portraits/constants/hood.constants"
import {
  HAIR_COLORS,
  HEADWEAR_COLORS,
  INK,
  OFF_WHITE
} from "@/features/portraits/constants/palette.constants"
import { braid } from "@/features/portraits/helpers/braid"
import type { Strand } from "@/features/portraits/helpers/braid"
import { puff } from "@/features/portraits/helpers/puff"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitHoodProps = {
  color: Portrait["headwearColor"]
  hair: Portrait["hair"]
  hairColor: Portrait["hairColor"]
  /** The lining behind the neck, the sweatshirt on the shoulders, and the hood around the face. */
  layer: "lining" | "body" | "hood"
  /** How full of air the cheeks are, from 0 to 1. */
  cheeks: number
}

/** Loose fabric with a soft point on top, wide at the neck, where it is sewn to the sweatshirt. */
const FABRIC =
  "M206 32C194 33 98 48 92 142C88 196 97 236 103 268C106 286 101 298 95 309C91 317 94 325 102 331C130 353 164 367 200 366C236 367 270 353 298 331C306 325 309 317 305 309C299 298 294 286 297 268C303 236 312 196 308 142C303 70 248 50 206 32Z"

const LINING =
  "M200 60C140 60 106 100 104 170C104 250 122 300 150 340H250C278 300 296 250 296 170C294 100 260 60 200 60Z"

/** Along the edge of the opening, a little way into the fabric. */
const SEAM =
  "M200 66C140 66 101 104 100 176C99 246 128 304 170 340M200 66C260 66 299 104 300 176C301 246 272 304 230 340"

const FOLDS =
  "M104 254C108 272 110 292 122 306M296 254C292 272 290 292 278 306M170 48C158 52 148 57 139 65"

/** Long hair comes out of the hood on both sides, or only where it is thrown over the shoulder. */
const LOCKS: Partial<Record<Portrait["hair"], readonly string[]>> = {
  long: SIDES,
  wavy: SIDES,
  extraLong: SIDES,
  sideSwept: SIDES.slice(1)
}

const BRAIDS = (
  [
    [
      [120, 188],
      [106, 236],
      [112, 296],
      [104, 344]
    ],
    [
      [128, 196],
      [122, 246],
      [132, 300],
      [126, 356]
    ]
  ] as const satisfies readonly Strand[]
).map((strand) => braid(strand, 10, 8))

/** One lock, on the left side. */
const LOCK =
  "M118 190C108 216 116 244 114 270C112 294 102 312 110 340C113 350 118 357 126 360C140 354 149 338 148 316C147 292 138 278 137 256C136 236 130 222 128 202Z"

const LOCK_STRANDS = "M122 238C126 262 124 286 121 306C120 318 121 328 125 338"

/** A sweatshirt with its hood up. The face and the front of the hair stay in sight. */
export function PortraitHood({ color, hair, hairColor, layer, cheeks }: PortraitHoodProps) {
  const { base, shade } = HEADWEAR_COLORS[color]
  // It is loose, so full cheeks move all of it a little.
  const air = cheeks * HOOD_GIVE
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }

  if (layer === "body") return <path d={TORSO} fill={base} {...line} />
  if (layer === "lining") {
    return (
      <>
        <path d={LINING} fill={shade} />
        <path d={LINING} fill={INK} opacity="0.35" />
      </>
    )
  }

  return (
    <g>
      <path
        d={`${puff(FABRIC, air)}${puff(HOOD_OPENING, air)}`}
        fill={base}
        fillRule="evenodd"
        {...line}
      />
      <path
        d={puff(SEAM, air)}
        fill="none"
        {...line}
        stroke={shade}
        strokeWidth="3.5"
        strokeDasharray="7 7"
      />
      <path d={puff(FOLDS, air)} fill="none" {...line} stroke={shade} strokeWidth="6" />
      {LOCKS[hair]?.map((side) => (
        <g key={side} transform={side}>
          <path d={LOCK} fill={HAIR_COLORS[hairColor]} {...line} />
          <path d={LOCK_STRANDS} fill="none" {...line} strokeOpacity="0.4" strokeWidth="5" />
        </g>
      ))}
      {hair === "sideBraid" && <PortraitSideBraid color={hairColor} braidOnly />}
      {hair === "braids" &&
        SIDES.map((side) => (
          <g key={side} transform={side}>
            {BRAIDS.map((strand) => (
              <PortraitBraid key={strand.line} braid={strand} color={hairColor} />
            ))}
          </g>
        ))}
      {SIDES.map((side) => (
        <g key={side} transform={side} fill="none" {...line}>
          <path d="M165 345C161 356 169 368 164 388" strokeWidth="10" />
          <path d="M165 345C161 356 169 368 164 388" stroke={OFF_WHITE} strokeWidth="4" />
          <circle cx="165" cy="344" r="4" fill={shade} strokeWidth="3" />
        </g>
      ))}
    </g>
  )
}
