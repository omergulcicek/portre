import type { BodyCostumeProps } from "@/features/portraits/components/BodyCostume"
import { GalaChest } from "@/features/portraits/components/GalaChest"
import { BODY_SCALE, SHOULDER_LINE } from "@/features/portraits/constants/body.constants"
import { GALA } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type GalaBodyProps = Pick<BodyCostumeProps, "half" | "shoulder" | "hip" | "torso"> & {
  cloth: string
  skin: string
  size: Pick<Portrait, "height" | "build">
}

/** A dress that opens wide above the shoes, with a dotted border like the shawl. */
export function GalaBody({ half, shoulder, hip, torso, cloth, skin, size }: GalaBodyProps) {
  const wide = half + 6

  return (
    <>
      <g className="portrait-skirt">
        <path
          d={`M${-half} ${hip - 1}H${half}C${half + 0.6} -14 ${half + 2} -8 ${wide} -3.6Q0 -1.4 ${-wide} -3.6C${-half - 2} -8 ${-half - 0.6} -14 ${-half} ${hip - 1}Z`}
          fill={GALA.cloth}
        />
        <path
          d={`M${-half - 2.4} -9Q0 -6.6 ${half + 2.4} -9L${wide} -3.6Q0 -1.4 ${-wide} -3.6Z`}
          fill={cloth}
        />
        <path
          d={`M-5 ${hip + 3}Q-5.4 -14 -6.4 -10.4M1 ${hip + 4}V-10.4M6.4 ${hip + 3}Q6.8 -14 7.8 -10.6`}
          fill="none"
          stroke={GALA.fold}
          strokeWidth="0.9"
        />
      </g>
      <path d={torso} fill={GALA.cloth} />
      {/* On the way from a bust, another one that changes its shape takes its place. */}
      <g
        className="portrait-chest"
        transform={`scale(${1 / BODY_SCALE}) translate(-200 ${shoulder * BODY_SCALE - SHOULDER_LINE})`}
      >
        <GalaChest size={size} fullBody skin={skin} />
      </g>
    </>
  )
}
