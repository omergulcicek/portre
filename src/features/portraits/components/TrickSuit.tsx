import { PortraitBody } from "@/features/portraits/components/PortraitBody"
import type { Holding } from "@/features/portraits/constants/held.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type TrickSuitProps = {
  /** The same character in the other clothes. */
  portrait: Portrait
  holding?: Holding
}

const CLIP = "trick-suit"
const HIDDEN = { scale: "0 0" }

/**
 * Other clothes over the ones of the body. They only show inside four pieces that the trick lets
 * grow: the chest from its middle, the arms from the shoulders and the legs from the hip.
 */
export function TrickSuit({ portrait, holding }: TrickSuitProps) {
  const feet = feetLine(portrait.height)

  return (
    <>
      <clipPath id={CLIP}>
        <path data-prop="suit-chest" style={HIDDEN} d="M-100 -100H100V100H-100Z" />
        <path data-prop="suit-arm-left" style={HIDDEN} d="M0 0H100V100H0Z" />
        <path data-prop="suit-arm-right" style={HIDDEN} d="M0 0H100V100H0Z" />
        <path data-prop="suit-legs" style={HIDDEN} d="M-100 0H100V100H-100Z" />
      </clipPath>
      {/* The clip counts from the feet, like every prop. */}
      <g transform={`translate(200 ${feet})`} clipPath={`url(#${CLIP})`}>
        <g transform={`translate(-200 ${-feet})`}>
          <PortraitBody portrait={portrait} clipId={`${CLIP}-body`} holding={holding} />
        </g>
      </g>
    </>
  )
}
