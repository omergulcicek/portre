import type { BodyCostumeProps } from "@/features/portraits/components/BodyCostume"
import { GownChest } from "@/features/portraits/components/GownChest"
import { BODY_SCALE, SHOULDER_LINE } from "@/features/portraits/constants/body.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type GownBodyProps = Pick<BodyCostumeProps, "half" | "shoulder" | "hip" | "torso"> & {
  cloth: string
  skin: string
  size: Pick<Portrait, "height" | "build">
}

/** The gown down to the ankles, with its low round neckline. */
export function GownBody({ half, shoulder, hip, torso, cloth, skin, size }: GownBodyProps) {
  const wide = half + 5.6

  return (
    <>
      <path
        className="portrait-skirt"
        d={`M${-half} ${hip - 1}H${half}L${wide} -4.2Q0 -2.6 ${-wide} -4.2Z`}
        fill={cloth}
      />
      <path d={torso} fill={cloth} />
      {/* On the way from a bust, another one that changes its shape takes its place. */}
      <g
        className="portrait-chest"
        transform={`scale(${1 / BODY_SCALE}) translate(-200 ${shoulder * BODY_SCALE - SHOULDER_LINE})`}
      >
        <GownChest size={size} fullBody skin={skin} />
      </g>
    </>
  )
}
