import { BodyArm } from "@/features/portraits/components/BodyArm"
import { BodyLegs } from "@/features/portraits/components/BodyLegs"
import { BodyTop } from "@/features/portraits/components/BodyTop"
import { BODY_LINE, BODY_SCALE } from "@/features/portraits/constants/body.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBodyProps = {
  portrait: Portrait
  clipId: string
}

/** Everything below the chin, from the proportions of Arasta: it stands and faces the visitor. */
export function PortraitBody({ portrait, clipId }: PortraitBodyProps) {
  const size = bodySize(portrait)

  return (
    <g
      {...BODY_LINE}
      transform={`translate(200 ${feetLine(portrait.height)}) scale(${BODY_SCALE})`}
    >
      <BodyLegs portrait={portrait} size={size} />
      <BodyArm portrait={portrait} size={size} side="left" />
      <BodyArm portrait={portrait} size={size} side="right" />
      <BodyTop portrait={portrait} size={size} clipId={clipId} />
    </g>
  )
}
