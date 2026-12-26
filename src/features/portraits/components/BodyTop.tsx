import {
  ACCESSORY_COLORS,
  CLOTHES_COLORS,
  clothesDetail,
  clothesPattern,
  HEADWEAR_COLORS,
  innerTop,
  SKIN_TONES,
  tieColor,
  varsitySleeves
} from "@/features/portraits/constants/palette.constants"
import type { BodySize } from "@/features/portraits/helpers/body-size"
import { bothSides as both } from "@/features/portraits/helpers/both-sides"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type BodyTopProps = {
  portrait: Portrait
  size: BodySize
  clipId: string
  /** A pattern instead of the color. */
  fill?: string
}

/** The clothes from the shoulders to the hip, with what makes each of them easy to tell apart. */
export function BodyTop({ portrait, size: { half, shoulder, hip }, clipId, fill }: BodyTopProps) {
  const { clothes, clothesColor: color } = portrait
  const cloth = fill ?? CLOTHES_COLORS[color]
  const detail = clothesDetail(color)
  const skin = SKIN_TONES[portrait.skin].base
  const bend = Math.min(7, half - 1)
  // The chin covers the shoulders a little, so everything is measured from there down.
  const down = (distance: number) => shoulder + distance
  const torso = `M${-half} ${hip}V${down(7)}Q${-half} ${shoulder} ${bend - half} ${shoulder}H${half - bend}Q${half} ${shoulder} ${half} ${down(7)}V${hip}Z`
  const neckline = `M-5.5 ${shoulder}Q0 ${down(7)} 5.5 ${shoulder}Z`
  const hem = `M${-half} ${hip - 3}H${half}V${hip}H${-half}Z`
  const buttons = (from: number, to: number, count: number) =>
    Array.from({ length: count }, (_, index) => from + ((to - from) * index) / (count - 1))

  if (portrait.headwear === "hood") {
    const { base, shade } = HEADWEAR_COLORS[portrait.headwearColor]
    return (
      <>
        <path d={torso} fill={base} />
        <path d={`M-4.5 ${hip - 8}H4.5L6.5 ${hip - 3}H-6.5Z`} fill={base} stroke={shade} />
        <path d={hem} fill={shade} />
      </>
    )
  }

  switch (clothes) {
    case "sleeveless":
      return (
        <>
          <path d={torso} fill={skin} />
          <path
            d={`M${-half} ${hip}V${down(11)}Q${3 - half} ${down(8)} ${3.4 - half} ${shoulder}H-5Q0 ${down(12)} 5 ${shoulder}H${half - 3.4}Q${half - 3} ${down(8)} ${half} ${down(11)}V${hip}Z`}
            fill={cloth}
          />
        </>
      )
    case "tee":
      return (
        <>
          <path d={torso} fill={cloth} />
          <path d={neckline} fill={skin} />
        </>
      )
    case "striped":
      return (
        <>
          <clipPath id={clipId}>
            <path d={torso} />
          </clipPath>
          <path d={torso} fill={cloth} />
          <path
            d={buttons(down(7.5), hip - 2.5, 4)
              .map((y) => `M${-half} ${y}H${half}`)
              .join("")}
            clipPath={`url(#${clipId})`}
            stroke={clothesPattern(color)}
            strokeWidth="1.9"
          />
          <path d={torso} fill="none" />
          <path d={neckline} fill={skin} />
        </>
      )
    case "shirt":
      return (
        <>
          <path d={torso} fill={cloth} />
          <path d={`M0 ${down(5)}V${hip}`} fill="none" />
          {buttons(down(9.5), hip - 3, 3).map((y) => (
            <circle key={y} cx="2" cy={y} r="0.85" fill={detail} stroke="none" />
          ))}
          {both(`M0 ${down(5)}L4 ${down(9)}L7.5 ${down(2)}L5 ${shoulder}Z`).map(
            ({ key, ...path }) => (
              <path key={key} {...path} fill={cloth} />
            )
          )}
        </>
      )
    case "overalls":
      return (
        <>
          <path d={torso} fill={innerTop(color)} />
          <path d={neckline} fill={skin} />
          {both(`M${half - 5} ${shoulder + 0.4}L${half - 2.4} ${down(1.6)}L7 ${down(10)}H4Z`).map(
            ({ key, ...path }) => (
              <path key={key} {...path} fill={cloth} />
            )
          )}
          <path
            d={`M${-half} ${hip + 1}V${hip - 5}H-7V${down(9)}H7V${hip - 5}H${half}V${hip + 1}Z`}
            fill={cloth}
          />
          <path
            d={`M-3.4 ${down(13)}H3.4V${down(17)}Q0 ${down(19)} -3.4 ${down(17)}Z`}
            fill="none"
            stroke={detail}
            strokeOpacity="0.6"
            strokeWidth="0.8"
          />
          {[-5.4, 5.4].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={down(10.6)}
              r="1.1"
              fill={ACCESSORY_COLORS.gold.base}
              strokeWidth="0.7"
            />
          ))}
        </>
      )
    case "sweater": {
      const zigzag = Array.from({ length: 13 }, (_, index) => {
        const x = -half + (index * half) / 6
        return `${index === 0 ? "M" : "L"}${x} ${down(index % 2 === 0 ? 9 : 12)}`
      }).join("")
      return (
        <>
          <path d={torso} fill={cloth} />
          <path d={zigzag} fill="none" stroke={clothesPattern(color)} strokeWidth="1.7" />
          <path d={torso} fill="none" />
          <path
            d={`M-6.5 ${shoulder}Q0 ${down(9)} 6.5 ${shoulder}H4Q0 ${down(5)} -4 ${shoulder}Z`}
            fill={cloth}
          />
          <path d={hem} fill={cloth} />
          <path
            d={buttons(3 - half, half - 3, 5)
              .map((x) => `M${x} ${hip - 2.2}V${hip - 0.8}`)
              .join("")}
            stroke={detail}
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
        </>
      )
    }
    case "turtleneck":
      return (
        <>
          <path d={torso} fill={cloth} />
          <path
            d={`M-7 ${shoulder - 2}V${down(4)}Q0 ${down(8)} 7 ${down(4)}V${shoulder - 2}Z`}
            fill={cloth}
          />
          <path
            d={`M-3.5 ${down(2.5)}V${down(4)}M0 ${down(3)}V${down(4.6)}M3.5 ${down(2.5)}V${down(4)}`}
            stroke={detail}
            strokeWidth="0.9"
          />
        </>
      )
    case "varsity": {
      const trim = varsitySleeves(color)
      return (
        <>
          <path d={torso} fill={innerTop(color)} />
          {both(
            `M5 ${shoulder}H${half - bend}Q${half} ${shoulder} ${half} ${down(7)}V${hip}H0.8V${down(11)}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          {both(`M6.5 ${down(2.2)}L2.4 ${down(11)}`).map(({ key, ...path }) => (
            <path key={key} {...path} fill="none" stroke={trim} strokeWidth="0.8" />
          ))}
          <path d={hem} fill={trim} />
          <path d={`M${1 - half} ${hip - 1.5}H${half - 1}`} stroke={cloth} strokeWidth="1" />
          {buttons(down(13), hip - 5, 2).map((y) => (
            <circle key={y} cx="2.8" cy={y} r="0.8" fill={trim} stroke="none" />
          ))}
        </>
      )
    }
    case "jacket":
      return (
        <>
          <path d={torso} fill={innerTop(color)} />
          {both(
            `M5 ${shoulder}H${half - bend}Q${half} ${shoulder} ${half} ${down(7)}V${hip + 1.5}H3.4L2.6 ${down(11)}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          {both(
            `M5 ${shoulder}L2.6 ${down(12)}L7 ${down(9)}L6 ${down(7)}L8.4 ${down(5.6)}Q8 ${down(2)} 6.4 ${shoulder}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
        </>
      )
    case "tactical":
    case "spySuit":
    case "sorceress":
    case "ranger":
    case "chainmail":
    case "mantle":
    case "kaftan":
    case "gown":
    case "stage":
    case "gala":
    case "armor":
    case "cape":
      return getWardrobe()?.top({ portrait, half, bend, shoulder, hip, torso, hem, fill })
    case "suit":
      return (
        <>
          <path d={torso} fill={CLOTHES_COLORS.white} />
          <path
            d={`M-1.7 ${down(2.6)}H1.7L1.2 ${down(5)}L2.2 ${down(12)}L0 ${down(14.6)}L-2.2 ${down(12)}L-1.2 ${down(5)}Z`}
            fill={tieColor(color)}
            strokeWidth="0.9"
          />
          {both(
            `M5 ${shoulder}H${half - bend}Q${half} ${shoulder} ${half} ${down(7)}V${hip + 2}H1.6L0 ${down(15)}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          {both(
            `M5 ${shoulder}L0 ${down(15)}L6.6 ${down(9)}L5.8 ${down(7)}L8.2 ${down(5.6)}Q8 ${down(2)} 6.4 ${shoulder}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          <circle cx="-3.2" cy={hip - 2.4} r="0.9" fill={detail} stroke="none" />
        </>
      )
  }
}
