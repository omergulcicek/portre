import { useId } from "react"

import { BodyArm } from "@/features/portraits/components/BodyArm"
import { BODY_LINE, BODY_SCALE } from "@/features/portraits/constants/body.constants"
import type { Holding } from "@/features/portraits/constants/held.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type TrickArmsProps = {
  portrait: Portrait
  holding?: Holding
}

/** What falls over the shoulders, so a raised arm would come out of it. */
const LONG_HAIR: readonly Portrait["hair"][] = [
  "bob",
  "lowPonytail",
  "curly",
  "braids",
  "sideBraid",
  "long",
  "wavy",
  "extraLong",
  "sideSwept"
]

/**
 * The arms once more, in front of the hair and of what is worn on the chest. They cover the ones of the body, and only show while they
 * are raised, see `poseStyles`.
 */
export function TrickArms({ portrait, holding }: TrickArmsProps) {
  const id = useId()
  if (!holding && !LONG_HAIR.includes(portrait.hair) && portrait.headwear !== "headscarf")
    return null
  const size = bodySize(portrait)
  const { character } = portrait
  const cloth = character && getWardrobe()?.traits[character]?.cloth

  return (
    <g
      {...BODY_LINE}
      transform={`translate(200 ${feetLine(portrait.height)}) scale(${BODY_SCALE})`}
    >
      {cloth?.({ id, scale: 1 / BODY_SCALE })}
      {(["left", "right"] as const).map((side) => (
        <g key={side} className={`portrait-raised-${side}`} opacity="0">
          <BodyArm
            portrait={portrait}
            size={size}
            side={side}
            held={holding?.[side]}
            fill={cloth && `url(#${id})`}
          />
        </g>
      ))}
    </g>
  )
}
