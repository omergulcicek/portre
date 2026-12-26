import { GalaBody } from "@/features/portraits/components/GalaBody"
import { GownBody } from "@/features/portraits/components/GownBody"
import { KaftanBody } from "@/features/portraits/components/KaftanBody"
import { StageBody } from "@/features/portraits/components/StageBody"
import {
  capeTop,
  CLOTHES_COLORS,
  clothesDetail,
  DWARVEN,
  RANGER,
  ROBE,
  SKIN_TONES,
  STEEL
} from "@/features/portraits/constants/palette.constants"
import { bothSides as both } from "@/features/portraits/helpers/both-sides"
import { chainMail } from "@/features/portraits/helpers/chain-mail"
import type { Portrait } from "@/features/portraits/types/portrait.types"

export type BodyCostumeProps = {
  portrait: Portrait
  half: number
  /** How round the shoulders are. */
  bend: number
  shoulder: number
  hip: number
  torso: string
  hem: string
  /** A pattern instead of the color. */
  fill?: string
}

/** The clothes that only ready-made portraits wear, on a full body. */
export function BodyCostume(props: BodyCostumeProps) {
  const { portrait, half, bend, shoulder, hip, torso, hem } = props
  const color = portrait.clothesColor
  const cloth = CLOTHES_COLORS[color]
  const detail = clothesDetail(color)
  const down = (distance: number) => shoulder + distance

  switch (portrait.clothes) {
    case "tactical":
      return (
        <>
          <path d={torso} fill={cloth} />
          {both(`M${half - 5} ${down(3)}L${half - 6} ${hip - 3}`).map(({ key, ...path }) => (
            <path key={key} {...path} fill="none" stroke={detail} strokeWidth="0.8" />
          ))}
          <path
            d={`M-7 ${shoulder - 2}V${down(4)}Q0 ${down(8)} 7 ${down(4)}V${shoulder - 2}Z`}
            fill={cloth}
          />
          <path d={`M0 ${down(3)}V${hip - 3}`} strokeWidth="2.6" />
          <path
            d={`M0 ${down(3)}V${hip - 3}`}
            stroke={STEEL.shade}
            strokeWidth="1.2"
            strokeDasharray="1 0.7"
            strokeLinecap="butt"
          />
          <path d={hem} fill={cloth} stroke={detail} strokeWidth="0.8" />
          <rect x="-2.2" y={hip - 3.6} width="4.4" height="4" rx="0.8" fill={STEEL.shade} />
        </>
      )
    case "spySuit": {
      const skin = SKIN_TONES[portrait.skin].base
      return (
        <>
          <path d={torso} fill={cloth} />
          {both(`M${half - 4} ${down(4)}Q${half - 6} ${down(10)} ${half - 4.6} ${hip - 3}`).map(
            ({ key, ...path }) => (
              <path key={key} {...path} fill="none" stroke={detail} strokeWidth="0.8" />
            )
          )}
          <path
            d={`M-5.6 ${shoulder - 1}Q-4.6 ${down(7)} 0 ${down(13)}Q4.6 ${down(7)} 5.6 ${shoulder - 1}Z`}
            fill={skin}
            strokeWidth="2.2"
          />
          <path
            d={`M-5.6 ${shoulder}Q-4.6 ${down(7)} 0 ${down(13)}Q4.6 ${down(7)} 5.6 ${shoulder}`}
            fill="none"
            stroke={STEEL.shade}
            strokeWidth="0.8"
            strokeDasharray="0.9 0.6"
            strokeLinecap="butt"
          />
          <path d={`M0 ${down(13)}V${hip - 3}`} />
          <rect
            x="-1"
            y={down(12)}
            width="2"
            height="2.8"
            rx="0.4"
            fill={STEEL.shade}
            strokeWidth="0.7"
          />
          <path d={`M${-half} ${hip - 3.4}H${half}V${hip}H${-half}Z`} fill={detail} />
          <rect x="-2.6" y={hip - 4} width="5.2" height="4.4" rx="0.8" fill={STEEL.shade} />
          <path
            d={`M-1.2 ${hip - 3}H1.2L0 ${hip - 1.8}L1.2 ${hip - 0.6}H-1.2L0 ${hip - 1.8}Z`}
            fill={CLOTHES_COLORS.red}
            stroke="none"
          />
          <path
            d={`M${0.6 - half} ${hip + 1.6}L${half - 0.6} ${hip + 3.4}V${hip + 6}L${0.6 - half} ${hip + 4.2}Z`}
            fill={STEEL.base}
          />
          <path d={`M-3 ${hip + 2}V${hip + 5}M3 ${hip + 2.6}V${hip + 5.6}`} strokeWidth="0.9" />
          <path d={`M1.4 ${hip * 0.54}H${half - 0.4}`} strokeWidth="2.8" />
          <path d={`M1.6 ${hip * 0.54}H${half - 0.6}`} stroke={STEEL.base} strokeWidth="1" />
        </>
      )
    }
    case "sorceress": {
      const skin = SKIN_TONES[portrait.skin].base
      const black = CLOTHES_COLORS.black
      return (
        <>
          <g className="portrait-skirt">
            {both(
              `M${half - 5.4} ${hip - 1}H${half + 0.4}L${half + 3.6} ${hip * 0.3}L${half - 0.6} ${hip * 0.16}L${half - 4} ${hip * 0.5}Z`
            ).map(({ key, ...path }) => (
              <path key={key} {...path} fill={cloth} />
            ))}
            {both(`M${half - 1.6} ${hip + 2}L${half + 0.8} ${hip * 0.3}`).map(
              ({ key, ...path }) => (
                <path key={key} {...path} strokeWidth="0.8" />
              )
            )}
          </g>
          <path d={torso} fill={skin} />
          <path
            d={`M-4.6 ${shoulder}H4.6Q5 ${down(5)} ${half} ${down(8.4)}V${hip}L0 ${hip + 3.4}L${-half} ${hip}V${down(8.4)}Q-5 ${down(5)} -4.6 ${shoulder}Z`}
            fill={cloth}
          />
          <path
            d={`M0 ${down(9)}V${hip - 2}M-3.6 ${down(9)}Q-2.6 ${down(14)} -3.8 ${hip - 2.6}M3.6 ${down(9)}Q2.6 ${down(14)} 3.8 ${hip - 2.6}`}
            fill="none"
            strokeWidth="0.8"
          />
          <path d={`M-1.9 ${down(4.4)}H1.9L0 ${down(7.6)}Z`} fill={skin} strokeWidth="0.8" />
          <path
            d={`M-5 ${shoulder - 1.4}H5L5.4 ${down(2)}Q0 ${down(5)} -5.4 ${down(2)}Z`}
            fill={black}
          />
          <path
            d={`M${-half} ${hip - 2.4}L0 ${hip + 0.6}L${half} ${hip - 2.4}V${hip}L0 ${hip + 3.4}L${-half} ${hip}Z`}
            fill={black}
          />
        </>
      )
    }
    case "ranger": {
      const front = half - 5
      // The arms hang beside it, so it opens below the hands.
      const edge = hip * 0.34
      return (
        <>
          <g className="portrait-skirt">
            <path
              d={`M${1 - half} ${hip - 1}H${half - 1}V${hip * 0.5}L0.6 ${hip * 0.46}L0 ${hip * 0.66}L-0.6 ${hip * 0.46}L${1 - half} ${hip * 0.5}Z`}
              fill={RANGER.tunic}
            />
            {both(`M${half} ${hip - 1}L${half + 2} ${edge}L${front} ${edge + 1}V${hip - 1}Z`).map(
              ({ key, ...path }) => (
                <path key={key} {...path} fill={RANGER.coat} />
              )
            )}
          </g>
          <path d={torso} fill={RANGER.tunic} />
          <path
            d={`M0 ${down(9)}V${hip - 3}M-1.4 ${down(14)}L1.4 ${down(16)}M1.4 ${down(14)}L-1.4 ${down(16)}`}
            stroke={RANGER.lace}
            strokeWidth="0.8"
          />
          <path
            d={`M${-front - 1} ${hip - 2.6}H${front + 1}V${hip + 0.6}H${-front - 1}Z`}
            fill={RANGER.leather}
          />
          <path d={`M-1.9 ${hip - 1}V${hip * 0.6}`} strokeWidth="3.2" />
          <path d={`M-1.9 ${hip - 1}V${hip * 0.6}`} stroke={RANGER.leather} strokeWidth="1.4" />
          {both(
            `M4 ${shoulder}H${half - bend}Q${half} ${shoulder} ${half} ${down(7)}V${hip}H${front}L3 ${down(8)}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={RANGER.coat} />
          ))}
          <path d={`M${half - 1.6} ${down(7)}L${2 - front} ${hip - 1.6}`} strokeWidth="3.8" />
          <path
            d={`M${half - 1.6} ${down(7)}L${2 - front} ${hip - 1.6}`}
            stroke={RANGER.leather}
            strokeWidth="1.8"
          />
          <rect
            x="-2"
            y={hip - 3}
            width="4"
            height="4"
            rx="0.8"
            fill={STEEL.shade}
            strokeWidth="1"
          />
          {both(
            `M4 ${shoulder}H${half - bend}Q${half + 1.5} ${shoulder} ${half + 1.5} ${down(7)}Q${half / 2} ${down(10)} 0 ${down(9)}V${down(6)}Q3 ${down(4)} 4 ${shoulder}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          <path
            d={`M0 ${down(4.6)}Q3.4 ${down(7)} 0 ${down(10.6)}Q-3.4 ${down(7)} 0 ${down(4.6)}Z`}
            fill={STEEL.shade}
            strokeWidth="0.9"
          />
        </>
      )
    }
    case "chainmail": {
      const wide = half + 0.6
      const edge = hip * 0.4
      const columns = Math.floor(wide - 0.6)
      return (
        <>
          <g className="portrait-skirt">
            <path d={`M${-wide} ${hip - 1}H${wide}V${edge}H${-wide}Z`} fill={DWARVEN.mail} />
            <path
              d={chainMail({
                left: -columns,
                top: hip + 1.4,
                columns,
                rows: Math.floor((edge - hip - 1.3) / 1.5),
                size: 1
              })}
              fill="none"
              stroke={DWARVEN.link}
              strokeWidth="0.6"
            />
            {both(`M0.8 ${hip - 1}H${wide}V${edge - 3.4}L${half * 0.55} ${edge - 2.6}Z`).map(
              ({ key, ...path }) => (
                <path key={key} {...path} fill={DWARVEN.tunic} />
              )
            )}
            {both(`M${half * 0.55 + 0.6} ${edge - 4.6}L${wide - 1} ${edge - 5.4}`).map(
              ({ key, ...path }) => (
                <path key={key} {...path} stroke={cloth} strokeWidth="1" />
              )
            )}
          </g>
          <path d={torso} fill={DWARVEN.mail} />
          <path
            d={chainMail({
              left: -5,
              top: down(3),
              columns: 5,
              rows: Math.floor((hip - shoulder - 5) / 1.5),
              size: 1
            })}
            fill="none"
            stroke={DWARVEN.link}
            strokeWidth="0.6"
          />
          {both(
            `M6 ${shoulder}H${half - bend}Q${half} ${shoulder} ${half} ${down(7)}V${hip}H2.6Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={DWARVEN.leather} />
          ))}
          {both(`M6.6 ${down(3)}L4 ${hip - 4}`).map(({ key, ...path }) => (
            <path key={key} {...path} stroke={cloth} strokeWidth="0.9" />
          ))}
          <path d={`M${-half} ${hip - 2.8}H${half}V${hip + 0.6}H${-half}Z`} fill={DWARVEN.seam} />
          <rect x="-2.4" y={hip - 3.4} width="4.8" height="4.6" rx="0.8" fill={cloth} />
        </>
      )
    }
    case "mantle": {
      const foot = hip * 0.16
      return (
        <>
          <g className="portrait-skirt">
            <path
              d={`M${1 - half} ${hip - 1}H${half - 1}L${half + 1} ${foot}Q0 ${foot + 1.6} ${-half - 1} ${foot}Z`}
              fill={ROBE.base}
            />
            <path
              d={`M-1.6 ${hip + 3}L-2.4 ${foot - 1}M2 ${hip + 5}L2.6 ${foot - 1}`}
              stroke={ROBE.shade}
              strokeWidth="0.8"
            />
            {both(
              `M${half - 3.4} ${hip - 1}H${half}L${half + 3.4} ${foot - 0.6}Q${half} ${foot + 1.4} ${half - 3.6} ${foot + 0.6}Z`
            ).map(({ key, ...path }) => (
              <path key={key} {...path} fill={cloth} />
            ))}
            {both(`M${half - 0.8} ${hip + 3}L${half + 0.6} ${foot - 1.4}`).map(
              ({ key, ...path }) => (
                <path key={key} {...path} fill="none" strokeOpacity="0.3" strokeWidth="0.8" />
              )
            )}
          </g>
          <path d={torso} fill={ROBE.base} />
          <path
            d={`M${3.4 - half} ${hip - 3}H${half - 3.4}V${hip}H${3.4 - half}Z`}
            fill={ROBE.belt}
          />
          <path d={`M1.6 ${hip}V${hip * 0.62}`} strokeWidth="2.6" />
          <path d={`M1.6 ${hip}V${hip * 0.62}`} stroke={ROBE.belt} strokeWidth="1.1" />
          {both(
            `M4 ${shoulder}H${half - bend}Q${half + 0.8} ${shoulder} ${half + 0.8} ${down(7)}L${half} ${hip}H${half - 3.4}Q${half - 4} ${down(12)} 0 ${down(8)}V${down(5)}Q3 ${down(4)} 4 ${shoulder}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          {/* The cloak falls in one piece, so the line at the hip goes away. */}
          {both(`M${half - 2.8} ${hip}H${half - 0.6}`).map(({ key, ...path }) => (
            <path key={key} {...path} stroke={cloth} strokeWidth="1.6" strokeLinecap="butt" />
          ))}
          {both(`M${half - 3} ${down(7)}Q${half - 1.6} ${down(11)} ${half - 1.7} ${hip - 2}`).map(
            ({ key, ...path }) => (
              <path key={key} {...path} fill="none" strokeOpacity="0.3" strokeWidth="0.8" />
            )
          )}
          <path
            d={`M0 ${down(4)}L2.4 ${down(6.8)}L0 ${down(9.6)}L-2.4 ${down(6.8)}Z`}
            fill={STEEL.shade}
            strokeWidth="0.9"
          />
        </>
      )
    }
    case "gown":
      return (
        <GownBody
          {...{ half, shoulder, hip, torso }}
          cloth={props.fill ?? cloth}
          skin={SKIN_TONES[portrait.skin].base}
          size={portrait}
        />
      )
    case "stage":
      return <StageBody {...{ shoulder, torso }} size={portrait} />
    case "gala":
      return (
        <GalaBody
          {...{ half, shoulder, hip, torso }}
          cloth={props.fill ?? cloth}
          skin={SKIN_TONES[portrait.skin].base}
          size={portrait}
        />
      )
    case "kaftan":
      return (
        <KaftanBody
          {...{ half, shoulder, hip, torso }}
          size={portrait}
          cloth={props.fill ?? cloth}
        />
      )
    case "armor":
      return (
        <>
          <path d={torso} fill={STEEL.base} />
          <path d={`M0 ${down(9)}V${hip}M-4 ${down(6)}Q0 ${down(12)} 4 ${down(6)}`} fill="none" />
          <path d={hem} fill={STEEL.shade} />
          {both(
            `M4 ${shoulder}H${half - bend}Q${half + 3} ${shoulder} ${half + 3} ${down(7)}V${down(11)}Q${half - 3} ${down(9)} 4 ${down(3)}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          {[-1, 1].flatMap((side) =>
            [down(7), down(14)].map((y, index) => (
              <circle
                key={`${side} ${y}`}
                cx={side * (index === 0 ? half - 3 : Math.max(half - 6, 3.6))}
                cy={y}
                r="2.3"
                fill={STEEL.shade}
                strokeWidth="1.1"
              />
            ))
          )}
        </>
      )
    case "cape":
      return (
        <>
          <path d={torso} fill={capeTop(color)} />
          {both(
            `M4 ${shoulder}H${half - bend}Q${half + 3} ${shoulder} ${half + 3} ${down(7)}V${down(16)}Q${half - 3} ${down(13)} 3 ${down(6)}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
          {both(
            `M3 ${down(6)}L4 ${down(-3)}L15 ${down(-10)}Q16.5 ${down(-3)} 12 ${down(3)}Q8 ${down(6)} 3 ${down(6)}Z`
          ).map(({ key, ...path }) => (
            <path key={key} {...path} fill={cloth} />
          ))}
        </>
      )
    default:
      return null
  }
}
