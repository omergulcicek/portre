import type { BodyCostumeProps } from "@/features/portraits/components/BodyCostume"
import { StageChest } from "@/features/portraits/components/StageChest"
import { BODY_SCALE, SHOULDER_LINE } from "@/features/portraits/constants/body.constants"
import { STAGE } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type StageBodyProps = Pick<BodyCostumeProps, "shoulder" | "torso"> & {
  size: Pick<Portrait, "height" | "build">
}

export function StageBody({ shoulder, torso, size }: StageBodyProps) {
  return (
    <>
      <path d={torso} fill={STAGE.sleeve} />
      {/* On the way from a bust, another one that changes its shape takes its place. */}
      <g
        className="portrait-chest"
        transform={`scale(${1 / BODY_SCALE}) translate(-200 ${shoulder * BODY_SCALE - SHOULDER_LINE})`}
      >
        <StageChest size={size} fullBody />
      </g>
    </>
  )
}
