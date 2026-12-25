import { BodyArm } from "@/features/portraits/components/BodyArm"
import { BODY_LINE, BODY_SCALE } from "@/features/portraits/constants/body.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type TrickArmsProps = {
  portrait: Portrait
}

/** What falls over the shoulders, so a raised arm would come out of it. */
const LONG_HAIR: readonly Portrait["hair"][] = [
  "bob",
  "lowPonytail",
  "braids",
  "long",
  "wavy",
  "extraLong",
  "sideSwept"
]

/**
 * The arms once more, in front of the hair. They cover the ones of the body, and only show while they
 * are raised, see `poseStyles`.
 */
export function TrickArms({ portrait }: TrickArmsProps) {
  if (!LONG_HAIR.includes(portrait.hair) && portrait.headwear !== "headscarf") return null
  const size = bodySize(portrait)

  return (
    <g
      {...BODY_LINE}
      transform={`translate(200 ${feetLine(portrait.height)}) scale(${BODY_SCALE})`}
    >
      {(["left", "right"] as const).map((side) => (
        <g key={side} className={`portrait-raised-${side}`} opacity="0">
          <BodyArm portrait={portrait} size={size} side={side} />
        </g>
      ))}
    </g>
  )
}
