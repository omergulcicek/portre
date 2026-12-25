import { BodyArm } from "@/features/portraits/components/BodyArm"
import { BodyLegs } from "@/features/portraits/components/BodyLegs"
import { BodyTop } from "@/features/portraits/components/BodyTop"
import { PortraitCloak } from "@/features/portraits/components/PortraitCloak"
import { BODY_LINE, BODY_SCALE } from "@/features/portraits/constants/body.constants"
import type { Holding } from "@/features/portraits/constants/held.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBodyProps = {
  portrait: Portrait
  clipId: string
  holding?: Holding
  /** A pattern for the clothes, instead of their color. */
  cloth?: string
  /** The cloak is drawn on its own. */
  cloakless?: boolean
}

/** Everything below the chin, from the proportions of Arasta: it stands and faces the visitor. */
export function PortraitBody({
  portrait,
  clipId,
  holding,
  cloth,
  cloakless = false
}: PortraitBodyProps) {
  const size = bodySize(portrait)

  return (
    <g
      {...BODY_LINE}
      transform={`translate(200 ${feetLine(portrait.height)}) scale(${BODY_SCALE})`}
    >
      {!cloakless && <PortraitCloak portrait={portrait} />}
      <BodyLegs portrait={portrait} size={size} />
      <BodyArm portrait={portrait} size={size} side="left" held={holding?.left} fill={cloth} />
      <BodyArm portrait={portrait} size={size} side="right" held={holding?.right} fill={cloth} />
      <BodyTop portrait={portrait} size={size} clipId={clipId} fill={cloth} />
    </g>
  )
}
