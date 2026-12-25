import type { BodyCostumeProps } from "@/features/portraits/components/BodyCostume"
import { KaftanChest } from "@/features/portraits/components/KaftanChest"
import { BODY_SCALE, SHOULDER_LINE } from "@/features/portraits/constants/body.constants"
import { FUR, KAFTAN } from "@/features/portraits/constants/palette.constants"
import { bothSides as both } from "@/features/portraits/helpers/both-sides"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** Tufts along a band of fur, from the shoulder down to the hem. */
const tufts = (from: number, to: number, x: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) }, (_, index) => {
    const y = from + index * step
    return `M${x + (index % 2) * 1.4} ${y}l0.7 1.6`
  }).join("")

type KaftanBodyProps = Pick<BodyCostumeProps, "half" | "shoulder" | "hip" | "torso"> & {
  cloth: string
  size: Pick<Portrait, "height" | "build">
}

/** An embroidered coat with a shawl of fur, open over a robe with a golden belt. */
export function KaftanBody({ half, shoulder, hip, torso, cloth, size }: KaftanBodyProps) {
  const down = (distance: number) => shoulder + distance
  const foot = -6
  const trim = { fill: "none", stroke: KAFTAN.gold, strokeWidth: 1 }

  return (
    <>
      <g className="portrait-skirt">
        <path d={`M-5 ${hip - 1}H5L6 ${foot}Q0 ${foot + 1} -6 ${foot}Z`} fill={KAFTAN.robe} />
        <path
          d={`M-2.4 ${hip + 4}L-3 ${foot - 2.4}M2.4 ${hip + 4}L3 ${foot - 2.4}`}
          strokeOpacity="0.4"
          strokeWidth="0.8"
        />
        <path d={`M0 ${hip + 3}V${foot - 1}`} {...trim} />
        <path d={`M-5.2 ${foot - 1.2}Q0 ${foot - 0.2} 5.2 ${foot - 1.2}`} {...trim} />
        {both(
          `M4 ${hip - 1}H${half}L${half + 4} ${foot + 0.6}Q${half - 2} ${foot + 2} 5 ${foot + 1.4}Z`
        ).map(({ key, ...path }) => (
          <path key={key} {...path} fill={cloth} />
        ))}
        {both(
          `M8.6 ${foot - 0.4}Q${half} ${foot - 0.2} ${half + 3} ${foot - 1}M${half - 0.6} ${hip + 5}L${half + 1.4} ${foot - 3}`
        ).map(({ key, ...path }) => (
          <path key={key} {...path} {...trim} />
        ))}
        {both(`M4.6 ${hip - 1}H8.2L8.6 ${foot + 1.4}Q6.4 ${foot + 2.4} 4.4 ${foot + 1.6}Z`).map(
          ({ key, ...path }) => (
            <path key={key} {...path} fill={FUR.base} />
          )
        )}
        {both(tufts(hip + 2, foot - 1, 5.7, 3.4)).map(({ key, ...path }) => (
          <path key={key} {...path} fill="none" stroke={FUR.shade} strokeWidth="0.8" />
        ))}
      </g>
      <path d={torso} fill={cloth} />
      <path d={`M-5 ${shoulder}H5V${hip}H-5Z`} fill={KAFTAN.robe} strokeWidth="0.8" />
      <path d={`M0 ${down(10)}V${hip - 4}`} {...trim} strokeDasharray="0.1 2" strokeWidth="1.4" />
      <path d={`M-6 ${hip - 3.8}H6V${hip + 0.8}H-6Z`} fill={KAFTAN.gold} />
      <path
        d={`M-5 ${hip - 1.5}H5`}
        stroke={KAFTAN.goldShade}
        strokeWidth="1"
        strokeDasharray="0.1 1.7"
      />
      <circle cy={hip - 1.5} r="3" fill={KAFTAN.gold} />
      <circle
        cy={hip - 1.5}
        r="1.1"
        fill={KAFTAN.collar}
        stroke={KAFTAN.goldShade}
        strokeWidth="0.7"
      />
      {/* On the way from a bust, another one that changes its shape takes its place. */}
      <g
        className="portrait-chest"
        transform={`scale(${1 / BODY_SCALE}) translate(-200 ${shoulder * BODY_SCALE - SHOULDER_LINE})`}
      >
        <KaftanChest size={size} fullBody />
      </g>
    </>
  )
}
