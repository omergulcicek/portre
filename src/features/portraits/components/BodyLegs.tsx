import { BodyShoe } from "@/features/portraits/components/BodyShoe"
import {
  BOTTOMS_COLORS,
  CLOTHES_COLORS,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import type { BodySize } from "@/features/portraits/helpers/body-size"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type BodyLegsProps = {
  portrait: Portrait
  size: BodySize
}

/** How far a skirt goes down, from the hip at 0 to the ground at 1, and how wide it opens. */
const SKIRTS = { skirt: { length: 0.42, flare: 3 }, longSkirt: { length: 0.8, flare: 4.5 } }

/** Both legs with their shoes, and what is worn on them. */
export function BodyLegs({ portrait, size: { half, hip } }: BodyLegsProps) {
  const { bottoms } = portrait
  const overalls = isHidden("bottoms", portrait)
  const { base, shade } = BOTTOMS_COLORS[portrait.bottomsColor]
  const cloth = overalls ? CLOTHES_COLORS[portrait.clothesColor] : base
  const wide = !overalls && bottoms === "wideLeg"
  const long = overalls || wide || bottoms === "trousers"
  const skirt = !overalls && (bottoms === "skirt" || bottoms === "longSkirt") && SKIRTS[bottoms]
  const high = portrait.shoes === "boots" || portrait.shoes === "highTops"
  const leg = half - 1.2
  const top = hip - 2

  return (
    <>
      {(["left", "right"] as const).map((side) => {
        const shoe = (
          <g className={`portrait-shoe-${side}`}>
            <BodyShoe portrait={portrait} width={half - 0.4} />
          </g>
        )
        return (
          <g key={side} className={`portrait-leg-${side}`}>
            <g transform={side === "left" ? "scale(-1 1)" : undefined}>
              {/* Trousers fall over the shoes, and go into high ones. Wide ones fall over those too. */}
              {long && (wide || !high) && shoe}
              <path
                d={
                  wide
                    ? `M0.4 ${top}H${leg}L${half + 2.4} -2.6H0.4Z`
                    : `M0.4 ${top}H${leg}V${long ? -4.4 : -2}H0.4Z`
                }
                fill={long ? cloth : SKIN_TONES[portrait.skin].base}
              />
              {wide && (
                <path
                  d={`M${half * 0.5} ${hip * 0.72}L${half * 0.62} -5.4`}
                  fill="none"
                  stroke={shade}
                  strokeWidth="0.8"
                />
              )}
              {!overalls && bottoms === "shorts" && (
                <>
                  <path d={`M0 ${top}H${half - 0.4}L${half} ${hip * 0.48}H0.2Z`} fill={cloth} />
                  <path
                    d={`M1.6 ${hip * 0.48 - 1.8}H${half - 1.6}`}
                    stroke={shade}
                    strokeWidth="0.8"
                  />
                </>
              )}
              {(!long || (!wide && high)) && shoe}
            </g>
          </g>
        )
      })}
      {skirt && (
        <g className="portrait-skirt">
          <path
            d={`M${-half} ${top}H${half}L${half + skirt.flare} ${hip * (1 - skirt.length)}Q0 ${hip * (1 - skirt.length) + 2.4} ${-half - skirt.flare} ${hip * (1 - skirt.length)}Z`}
            fill={cloth}
          />
          <path
            d={[-0.45, 0.1, 0.55]
              .map(
                (x) =>
                  `M${x * half} ${hip + 2.5}L${x * (half + skirt.flare)} ${hip * (1 - skirt.length) - 1}`
              )
              .join("")}
            fill="none"
            stroke={shade}
            strokeWidth="1"
          />
        </g>
      )}
    </>
  )
}
