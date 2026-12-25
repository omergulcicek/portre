import { BodyArm } from "@/features/portraits/components/BodyArm"
import { BodyLegs } from "@/features/portraits/components/BodyLegs"
import { BodyTop } from "@/features/portraits/components/BodyTop"
import { BODY_LINE, BODY_SCALE } from "@/features/portraits/constants/body.constants"
import type { Holding } from "@/features/portraits/constants/held.constants"
import { CLOTHES_COLORS } from "@/features/portraits/constants/palette.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBodyProps = {
  portrait: Portrait
  clipId: string
  holding?: Holding
  /** A pattern for the clothes, instead of their color. */
  cloth?: string
}

/** Has a cloak that hangs down behind the legs. */
const CLOAKED: readonly Portrait["clothes"][] = ["cape", "armor", "ranger", "mantle"]

/** Everything below the chin, from the proportions of Arasta: it stands and faces the visitor. */
export function PortraitBody({ portrait, clipId, holding, cloth }: PortraitBodyProps) {
  const size = bodySize(portrait)
  const { half, shoulder } = size

  return (
    <g
      {...BODY_LINE}
      transform={`translate(200 ${feetLine(portrait.height)}) scale(${BODY_SCALE})`}
    >
      {CLOAKED.includes(portrait.clothes) && portrait.headwear !== "hood" && (
        <path
          d={`M${-half} ${shoulder + 2}H${half}L${half + 9} -7Q0 -2 ${-half - 9} -7Z`}
          fill={CLOTHES_COLORS[portrait.clothesColor]}
        />
      )}
      <BodyLegs portrait={portrait} size={size} />
      <BodyArm portrait={portrait} size={size} side="left" held={holding?.left} fill={cloth} />
      <BodyArm portrait={portrait} size={size} side="right" held={holding?.right} fill={cloth} />
      <BodyTop portrait={portrait} size={size} clipId={clipId} fill={cloth} />
    </g>
  )
}
