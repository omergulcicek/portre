import { ACCESSORY_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { beadsOn, drape } from "@/features/portraits/helpers/drape"
import type { Drape } from "@/features/portraits/helpers/drape"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitNecklaceProps = {
  portrait: Portrait
  clipId: string
}

type Falls = {
  chain: Drape
  pearls: Drape
  pendant: Drape
  /** The bar of the pendant. */
  bar: number
  upper: Drape
  lower: Drape
}

/** From the sides of the neck over the neckline, down on the fabric. */
const OPEN: Falls = {
  chain: { width: 32, top: 298, bottom: 352, pull: 0 },
  pearls: { width: 32, top: 300, bottom: 346, pull: 0 },
  pendant: { width: 32, top: 292, bottom: 353, pull: 0.6 },
  bar: 13,
  upper: { width: 32, top: 296, bottom: 336, pull: 0 },
  lower: { width: 32, top: 296, bottom: 358, pull: 0.3 }
}

/** Inside a collar the neck is the only free place, down to where the two sides meet. */
const COLLARED: Falls = {
  chain: { width: 34, top: 296, bottom: 327, pull: 0 },
  pearls: { width: 34, top: 294, bottom: 324, pull: 0 },
  pendant: { width: 34, top: 290, bottom: 319, pull: 0.3 },
  bar: 9,
  upper: { width: 34, top: 286, bottom: 309, pull: 0 },
  lower: { width: 34, top: 292, bottom: 322, pull: 0 }
}

const SHIRT: Falls = {
  ...COLLARED,
  pendant: { width: 34, top: 290, bottom: 324, pull: 0.3 },
  bar: 12,
  lower: { width: 34, top: 296, bottom: 331, pull: 0 }
}

const FALLS: Record<Portrait["clothes"], Falls> = {
  tee: OPEN,
  striped: OPEN,
  sweater: OPEN,
  // Above the bib.
  overalls: {
    chain: { width: 32, top: 298, bottom: 340, pull: 0 },
    pearls: { width: 32, top: 298, bottom: 335, pull: 0 },
    pendant: { width: 32, top: 292, bottom: 332, pull: 0.5 },
    bar: 10,
    upper: { width: 32, top: 292, bottom: 323, pull: 0 },
    lower: { width: 32, top: 298, bottom: 337, pull: 0.2 }
  },
  jacket: OPEN,
  // On the skin, inside the V.
  sleeveless: {
    chain: { width: 32, top: 298, bottom: 342, pull: 0.2 },
    pearls: { width: 32, top: 298, bottom: 337, pull: 0.1 },
    pendant: { width: 32, top: 292, bottom: 338, pull: 0.6 },
    bar: 11,
    upper: { width: 32, top: 294, bottom: 325, pull: 0 },
    lower: { width: 32, top: 298, bottom: 345, pull: 0.4 }
  },
  shirt: SHIRT,
  varsity: SHIRT,
  // Closed higher, for the tie.
  suit: {
    ...COLLARED,
    chain: { width: 34, top: 292, bottom: 318, pull: 0 },
    pearls: { width: 34, top: 290, bottom: 316, pull: 0 },
    pendant: { width: 34, top: 288, bottom: 312, pull: 0.3 },
    upper: { width: 34, top: 284, bottom: 303, pull: 0 },
    lower: { width: 34, top: 290, bottom: 314, pull: 0 }
  },
  // Over the fabric, from under the folded collar.
  turtleneck: {
    chain: { width: 46, top: 326, bottom: 361, pull: 0 },
    pearls: { width: 46, top: 324, bottom: 360, pull: 0 },
    pendant: { width: 44, top: 322, bottom: 356, pull: 0.4 },
    bar: 11,
    upper: { width: 44, top: 322, bottom: 354, pull: 0 },
    lower: { width: 48, top: 324, bottom: 365, pull: 0.2 }
  }
}

/** Goes between the clothes and their collar, which covers what is under it. */
export function PortraitNecklace({ portrait, clipId }: PortraitNecklaceProps) {
  const { necklace, clothes } = portrait
  if (necklace === "none") return null

  const { base, shade } = ACCESSORY_COLORS[portrait.accessoryColor]
  const { chain, pearls, pendant, bar, upper, lower } = FALLS[clothes]
  const line = { fill: "none", strokeLinecap: "round" as const }

  // What it leaves on the fabric: soft enough to be felt more than seen.
  const shadow = (fall: Drape, width: number) => (
    <path
      d={drape(fall)}
      transform="translate(0 4)"
      {...line}
      stroke={INK}
      strokeOpacity="0.14"
      strokeWidth={width}
    />
  )
  // A dark line with a thinner one in color on top reads as outlined metal.
  const wire = (fall: Drape, ink: number, metal: number) => (
    <>
      {shadow(fall, ink)}
      <path d={drape(fall)} {...line} stroke={INK} strokeWidth={ink} />
      <path d={drape(fall)} {...line} stroke={base} strokeWidth={metal} />
    </>
  )

  return (
    <>
      {/* Ends at the inside of the neck's outline, as if it goes on around the back. */}
      <clipPath id={clipId}>
        <rect x="171" width="58" height="400" />
      </clipPath>
      <g clipPath={clothes === "turtleneck" ? undefined : `url(#${clipId})`}>
        {necklace === "chain" && (
          <>
            {shadow(chain, 6.4)}
            <path d={drape(chain)} {...line} stroke={INK} strokeWidth="6.4" />
            <path d={drape(chain)} {...line} stroke={shade} strokeWidth="2" />
            {/* Short dashes with round ends are the links. */}
            <path
              d={drape(chain)}
              {...line}
              stroke={base}
              strokeWidth="3.2"
              strokeDasharray="2.6 5.2"
            />
          </>
        )}
        {necklace === "pearls" && (
          <>
            {shadow(pearls, 10)}
            {beadsOn(pearls, 3.6, 6).map(({ x, y, r }) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <circle r={r} fill={shade} stroke={INK} strokeWidth="2.6" />
                <circle cx={-0.12 * r} cy={-0.14 * r} r={0.8 * r} fill={base} />
                <circle cx={-0.32 * r} cy={-0.36 * r} r={0.24 * r} fill="#fff" />
              </g>
            ))}
          </>
        )}
        {necklace === "pendant" && (
          <>
            {wire(pendant, 4.6, 2)}
            <g transform={`translate(200 ${pendant.bottom})`}>
              <rect
                x="-3.2"
                y="-1"
                width="6.4"
                height={bar}
                rx="2.4"
                fill={base}
                stroke={INK}
                strokeWidth="2.6"
              />
              <path d={`M1.4 2V${bar - 4}`} {...line} stroke={shade} strokeWidth="1.6" />
            </g>
          </>
        )}
        {necklace === "layered" && (
          <>
            {wire(upper, 4.6, 2)}
            {wire(lower, 5.4, 2.6)}
            <circle
              cx="200"
              cy={lower.bottom + 2}
              r="4.4"
              fill={base}
              stroke={INK}
              strokeWidth="2.6"
            />
            <circle cx="198.8" cy={lower.bottom + 0.8} r="1.2" fill="#fff" />
          </>
        )}
      </g>
    </>
  )
}
